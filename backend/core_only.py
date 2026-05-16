# -*- coding: utf-8 -*-
import base64
import csv
import cv2
import os
import sys

# PyInstaller 번들 실행 시 리소스 경로
if getattr(sys, "frozen", False):
    BASE_DIR = os.path.dirname(sys.executable)
else:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))

GLOBAL_MODEL_PATH = os.path.join(BASE_DIR, "global_model.json")
FACE_LANDMARKER_PATH = os.path.join(BASE_DIR, "face_landmarker.task")

from dotenv import load_dotenv
load_dotenv(os.path.join(BASE_DIR, ".env"))
import time
import threading
import asyncio
import json
from concurrent.futures import ThreadPoolExecutor
import platform
import numpy as np
import mediapipe as mp
import websockets
import pymysql

from mediapipe.tasks import python
from mediapipe.tasks.python import vision

from gaze_pipeline import (
    MODE_CALIBRATION,
    MODE_TRACKING,
    get_face_bbox_from_landmarks,
    get_pupil_position,
    get_head_pose,
    normalize_to_face_relative,
    GazeCalibrator,
    apply_gaze_mapping,
    GazeSmoother,
    CALIBRATION_POINTS_NORM,
    GlobalGazeModel,
    AffineFineTuner,
)

# ---------------------------
# 설정값
# ---------------------------
CAM_INDEX = 0 if platform.system() == "Darwin" else 0
BLINK_TH = 0.20
BLINK_COOLDOWN_SEC = 0.35
WEBCAM_STREAM_FPS = 12
WEBCAM_STREAM_SIZE = (320, 240)

WS_CLIENTS = set()
WS_LOOP = None
WS_HOST = "0.0.0.0"
WS_PORT = 8765

_tracking_pause_lock = threading.Lock()
tracking_paused = False

gaze_calibrator = None
gaze_smoother = None
affine_tuner = None    # ✅ 전역 선언
global_model = None    # ✅ 전역 선언
CALIBRATION_CSV_PATH = "calibration_data.csv"
_SAVE_EXECUTOR = ThreadPoolExecutor(max_workers=2)
FOLLOW_TARGET_CSV_PATH = "calibration_samples.csv"

DB_CONFIG = {
    "host": os.environ.get("DB_HOST", "ganadew.cvy4keuayqxj.ap-southeast-2.rds.amazonaws.com"),
    "port": int(os.environ.get("DB_PORT", "3306")),
    "database": os.environ.get("DB_NAME", "als_db"),
    "user": os.environ.get("DB_USER", "admin"),
    "password": os.environ.get("DB_PASSWORD", "hysdew333"),
}

_latest_env = {
    "head_yaw": 0.0, "head_pitch": 0.0, "head_roll": 0.0,
    "lighting_level": 0.0, "lighting_std": 0.0,
}

def _compute_lighting(rgb, face_bbox, frame_w, frame_h):
    x_min, y_min, x_max, y_max = face_bbox
    x1 = int(max(0, x_min * frame_w))
    y1 = int(max(0, y_min * frame_h))
    x2 = int(min(frame_w, x_max * frame_w))
    y2 = int(min(frame_h, y_max * frame_h))
    if x2 <= x1 or y2 <= y1:
        return 0.0, 0.0
    roi = rgb[y1:y2, x1:x2]
    if roi.size == 0:
        return 0.0, 0.0
    lum = roi[:, :, 0] * 0.299 + roi[:, :, 1] * 0.587 + roi[:, :, 2] * 0.114
    return float(np.mean(lum)), float(np.std(lum))

# ---------------------------
# WebSocket 서버 및 전송 함수
# ---------------------------
def start_ws_server_in_background(calibrator):
    global gaze_calibrator, WS_LOOP
    gaze_calibrator = calibrator

    async def _broadcast_json_async(obj):
        if not WS_CLIENTS: return
        payload = json.dumps(obj)
        await asyncio.gather(*[ws.send(payload) for ws in list(WS_CLIENTS)], return_exceptions=True)

    async def _ws_handler(websocket):
        WS_CLIENTS.add(websocket)
        try:
            async for raw in websocket:
                try:
                    msg = json.loads(raw)
                    if msg.get("type") == "calibration_start":
                        sw, sh = int(msg.get("screenWidth", 1920)), int(msg.get("screenHeight", 1080))
                        if gaze_calibrator:
                            gaze_calibrator.start_calibration(sw, sh)
                            nx, ny = CALIBRATION_POINTS_NORM[0]
                            await _broadcast_json_async({
                                "type": "calibration_show_point", "index": 0, "normX": nx, "normY": ny,
                            })
                    elif msg.get("type") == "follow_target_samples":
                        samples = msg.get("samples", [])
                        if samples:
                            sw = int(msg.get("screenWidth", 0)) or 1920
                            sh = int(msg.get("screenHeight", 0)) or 1080
                            source = msg.get("source", "unknown")
                            user_id = msg.get("userId")
                            def _do_save():
                                _save_calibration_samples(samples, source, sw, sh)
                            _SAVE_EXECUTOR.submit(_do_save)
                    elif msg.get("type") == "tracking_pause":
                        global tracking_paused
                        with _tracking_pause_lock:
                            tracking_paused = bool(msg.get("paused", True))

                    # ✅ 프로필 페이지 키보드 응시 데이터 수집
                    elif msg.get("type") == "profile_gaze_sample":
                        gaze_x = float(msg.get("gaze_x", 0))
                        gaze_y = float(msg.get("gaze_y", 0))
                        target_x = float(msg.get("target_x", 0))
                        target_y = float(msg.get("target_y", 0))
                        if global_model and global_model.loaded:
                            refined = global_model.predict(
                                gaze_x, gaze_y,
                                head_yaw=_latest_env["head_yaw"],
                                head_pitch=_latest_env["head_pitch"],
                                head_roll=_latest_env["head_roll"],
                                lighting_level=_latest_env["lighting_level"],
                                lighting_std=_latest_env["lighting_std"]
                            )
                            if refined and affine_tuner:
                                affine_tuner.add_sample(refined[0], refined[1], target_x, target_y)

                    # ✅ 게임 캘리브레이션 샘플 수집
                    elif msg.get("type") == "game_calibration_sample":
                        pred_x = float(msg.get("pred_x", 0))
                        pred_y = float(msg.get("pred_y", 0))
                        target_x = float(msg.get("target_x", 0))
                        target_y = float(msg.get("target_y", 0))
                        if affine_tuner:
                            affine_tuner.add_sample(pred_x, pred_y, target_x, target_y)

                    # ✅ 게임 3개 완료 → Affine 학습
                    elif msg.get("type") == "game_calibration_complete":
                        if affine_tuner:
                            affine_tuner.fit()
                        await _broadcast_json_async({"type": "finetune_complete"})

                    # ✅ 재캘리브레이션 → Affine만 리셋 (글로벌 모델 유지)
                    elif msg.get("type") == "recalibrate":
                        if affine_tuner:
                            affine_tuner.reset()
                        await _broadcast_json_async({"type": "recalibrate_ready"})

                except: pass
        finally:
            WS_CLIENTS.discard(websocket)

    def _run():
        global WS_LOOP
        async def _start_server():
            async with websockets.serve(_ws_handler, WS_HOST, WS_PORT) as server:
                print(f"WebSocket 서버 시작: ws://{WS_HOST}:{WS_PORT}")
                await asyncio.Future()

        loop = asyncio.new_event_loop()
        WS_LOOP = loop
        asyncio.set_event_loop(loop)
        loop.run_until_complete(_start_server())

    threading.Thread(target=_run, daemon=True).start()

def _save_calibration_samples(samples, source="unknown", screen_width=1920, screen_height=1080):
    if not samples:
        return
    env = _latest_env
    file_exists = os.path.isfile(FOLLOW_TARGET_CSV_PATH)
    try:
        with open(FOLLOW_TARGET_CSV_PATH, "a", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            if not file_exists:
                w.writerow([
                    "source", "target_x", "target_y", "gaze_x", "gaze_y", "avg_error",
                    "head_yaw", "head_pitch", "head_roll",
                    "lighting_level", "lighting_std",
                    "screen_width", "screen_height",
                ])
            for s in samples:
                tx = float(s.get("targetX", 0))
                ty = float(s.get("targetY", 0))
                gx = float(s.get("gazeX", 0))
                gy = float(s.get("gazeY", 0))
                err = ((tx - gx) ** 2 + (ty - gy) ** 2) ** 0.5
                w.writerow([
                    source, tx, ty, gx, gy, round(err, 6),
                    round(env["head_yaw"], 6), round(env["head_pitch"], 6), round(env["head_roll"], 6),
                    round(env["lighting_level"], 6), round(env["lighting_std"], 6),
                    screen_width, screen_height,
                ])
    except Exception as e:
        print(f"⚠️ calibration 저장 실패: {e}")

def _save_calibration_to_db(samples, screen_width, screen_height, user_id):
    if not samples:
        return
    env = _latest_env
    try:
        conn = pymysql.connect(**DB_CONFIG)
        try:
            with conn.cursor() as cur:
                cur.execute(
                    "UPDATE users SET screen_width = %s, screen_height = %s WHERE ID = %s",
                    (screen_width, screen_height, user_id),
                )
                cur.execute(
                    """INSERT INTO calibration (lighting_level, lighting_std, USERS_ID)
                       VALUES (%s, %s, %s)""",
                    (round(env["lighting_level"], 6), round(env["lighting_std"], 6), user_id),
                )
                cal_id = cur.lastrowid
                for s in samples:
                    tx = float(s.get("targetX", 0))
                    ty = float(s.get("targetY", 0))
                    gx = float(s.get("gazeX", 0))
                    gy = float(s.get("gazeY", 0))
                    err = ((tx - gx) ** 2 + (ty - gy) ** 2) ** 0.5
                    avg_err = round(err, 6)
                    cur.execute(
                        """INSERT INTO calibration_points (gaze_x, gaze_y, head_yaw, head_pitch, head_roll, target_x, target_y, avg_error, calibration_ID)
                           VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)""",
                        (gx, gy, env["head_yaw"], env["head_pitch"], env["head_roll"], tx, ty, avg_err, cal_id),
                    )
                if samples:
                    s0 = samples[0]
                    e0 = ((float(s0.get("targetX", 0)) - float(s0.get("gazeX", 0))) ** 2 + (float(s0.get("targetY", 0)) - float(s0.get("gazeY", 0))) ** 2) ** 0.5
                    print(f"📊 calibration_points 저장: {len(samples)}건, avg_error 예시={round(e0, 6)}")
            conn.commit()
        finally:
            conn.close()
    except Exception as e:
        print(f"⚠️ calibration DB 저장 실패: {e}")

def _broadcast_json(obj):
    if not WS_CLIENTS or WS_LOOP is None:
        return
    payload = json.dumps(obj)
    async def _send():
        await asyncio.gather(*[ws.send(payload) for ws in list(WS_CLIENTS)], return_exceptions=True)
    asyncio.run_coroutine_threadsafe(_send(), WS_LOOP)

# ---------------------------
# 눈 관련 계산 (EAR) 및 랜드마크
# ---------------------------
LEFT_EYE_PTS = [33, 133, 159, 145]
RIGHT_EYE_PTS = [362, 263, 386, 374]

def dist(a, b): return np.linalg.norm(np.array(a) - np.array(b))

def eye_ratio(landmarks, eye_indices, w, h):
    def pt(idx): return (landmarks[idx].x * w, landmarks[idx].y * h)
    v = dist(pt(eye_indices[2]), pt(eye_indices[3]))
    hor = dist(pt(eye_indices[0]), pt(eye_indices[1]))
    return v / (hor + 1e-6)

# ---------------------------
# 메인 루프
# ---------------------------
def main():
    global gaze_calibrator, gaze_smoother, global_model, affine_tuner  # ✅ global 선언
    calibrator = GazeCalibrator(mapping_method="regression")
    gaze_calibrator = calibrator
    gaze_smoother = GazeSmoother()
    global_model = GlobalGazeModel(GLOBAL_MODEL_PATH)  # ✅ 전역 변수에 할당
    affine_tuner = AffineFineTuner()                      # ✅ 전역 변수에 할당, 이름 통일
    start_ws_server_in_background(calibrator)

    cap_backend = cv2.CAP_AVFOUNDATION if platform.system() == "Darwin" else cv2.CAP_ANY
    cap = None
    cam_indices = [CAM_INDEX] + [i for i in [0, 1] if i != CAM_INDEX]
    for idx in cam_indices:
        cap = cv2.VideoCapture(idx, cap_backend)
        if cap.isOpened():
            ret, _ = cap.read()
            if ret:
                print(f"✅ 카메라 연결됨 (인덱스 {idx})")
                break
            cap.release()
            cap = None

    if not cap or not cap.isOpened():
        print("❌ 카메라 오픈 실패.")
        return

    base_options = python.BaseOptions(model_asset_path=FACE_LANDMARKER_PATH)
    options = vision.FaceLandmarkerOptions(
        base_options=base_options,
        running_mode=vision.RunningMode.VIDEO,
        num_faces=1
    )
    landmarker = vision.FaceLandmarker.create_from_options(options)

    blink_count, last_blink_time, prev_time = 0, 0.0, time.time()
    last_frame_send_time = 0.0
    if CALIBRATION_CSV_PATH and calibrator.load_calibration_csv(CALIBRATION_CSV_PATH):
        print(f"캘리브레이션 로드됨: {CALIBRATION_CSV_PATH}")

    print("시작. q를 눌러 종료하세요.")

    while True:
        ok, frame = cap.read()
        if not ok: break

        frame = cv2.flip(frame, 1)
        h, w = frame.shape[:2]
        now = time.time()

        with _tracking_pause_lock:
            paused = tracking_paused
        if paused:
            time.sleep(0.02)
            now = time.time()
            cv2.putText(frame, "TRACKING PAUSED", (20, 80), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (180, 180, 0), 2)
            fps = 1.0 / max(now - prev_time, 1e-6)
            prev_time = now
            cv2.putText(frame, f"FPS: {fps:.1f} BLINK: {blink_count}", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
            cv2.imshow("Gaze Tracker", frame)
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break
            continue

        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
        res = landmarker.detect_for_video(mp_image, int(time.time() * 1000))
        fps = 1.0 / max(now - prev_time, 1e-6)
        prev_time = now
        status = "NO FACE"

        if res.face_landmarks:
            lm = res.face_landmarks[0]
            face_bbox = get_face_bbox_from_landmarks(lm)
            hp = get_head_pose(lm, w, h)
            if hp:
                _latest_env["head_yaw"], _latest_env["head_pitch"], _latest_env["head_roll"] = hp
            lev, lstd = _compute_lighting(rgb, face_bbox, w, h)
            _latest_env["lighting_level"], _latest_env["lighting_std"] = lev, lstd

            for idx in (LEFT_EYE_PTS + RIGHT_EYE_PTS):
                p = lm[idx]
                cv2.circle(frame, (int(p.x * w), int(p.y * h)), 2, (0, 255, 0), -1)

            r1 = eye_ratio(lm, LEFT_EYE_PTS, w, h)
            r2 = eye_ratio(lm, RIGHT_EYE_PTS, w, h)
            ratio = (r1 + r2) / 2.0
            status = f"EAR: {ratio:.3f}"

            pupil_xy = get_pupil_position(lm)
            if pupil_xy:
                px, py = normalize_to_face_relative(pupil_xy[0], pupil_xy[1], face_bbox)

                if gaze_calibrator.is_collecting:
                    res_c = gaze_calibrator.add_gaze_sample(px, py)
                    if res_c == "next":
                        ni = gaze_calibrator.current_index
                        _broadcast_json({"type": "calibration_show_point", "index": ni, "normX": CALIBRATION_POINTS_NORM[ni][0], "normY": CALIBRATION_POINTS_NORM[ni][1]})
                    elif res_c == "complete":
                        gaze_smoother.reset()
                        if CALIBRATION_CSV_PATH: gaze_calibrator.save_calibration_csv(CALIBRATION_CSV_PATH)
                        _broadcast_json({"type": "calibration_complete"})
                    ox, oy = gaze_smoother.update(max(0, min(1, px)), max(0, min(1, py)))
                    _broadcast_json({
                        "type": "gaze",
                        "x": float(ox),
                        "y": float(oy),
                        "head_yaw": float(_latest_env.get("head_yaw", 0.0)),
                        "head_pitch": float(_latest_env.get("head_pitch", 0.0)),
                        "head_roll": float(_latest_env.get("head_roll", 0.0)),
                    })

                elif gaze_calibrator.has_valid_model():
                    s_xy = apply_gaze_mapping(gaze_calibrator, px, py)
                    if s_xy:
                        if global_model and global_model.loaded:
                            # ✅ 글로벌 모델로 2차 보정
                            refined = global_model.predict(
                                s_xy[0], s_xy[1],
                                head_yaw=_latest_env["head_yaw"],
                                head_pitch=_latest_env["head_pitch"],
                                head_roll=_latest_env["head_roll"],
                                lighting_level=_latest_env["lighting_level"],
                                lighting_std=_latest_env["lighting_std"]
                            )
                            # ✅ Affine 파인튜닝 보정
                            final_x, final_y = affine_tuner.apply(refined[0], refined[1])
                            ox, oy = gaze_smoother.update(final_x, final_y)
                        else:
                            ox, oy = gaze_smoother.update(s_xy[0], s_xy[1])
                    else:
                        ox, oy = gaze_smoother.update(max(0, min(1, px)), max(0, min(1, py)))
                    _broadcast_json({
                        "type": "gaze",
                        "x": float(ox),
                        "y": float(oy),
                        "head_yaw": float(_latest_env.get("head_yaw", 0.0)),
                        "head_pitch": float(_latest_env.get("head_pitch", 0.0)),
                        "head_roll": float(_latest_env.get("head_roll", 0.0)),
                    })

                else:
                    ox, oy = gaze_smoother.update(max(0, min(1, px)), max(0, min(1, py)))
                    _broadcast_json({
                        "type": "gaze",
                        "x": float(ox),
                        "y": float(oy),
                        "head_yaw": float(_latest_env.get("head_yaw", 0.0)),
                        "head_pitch": float(_latest_env.get("head_pitch", 0.0)),
                        "head_roll": float(_latest_env.get("head_roll", 0.0)),
                    })

            if ratio < BLINK_TH and (now - last_blink_time) > BLINK_COOLDOWN_SEC:
                blink_count += 1
                last_blink_time = now
                _broadcast_json({"type": "blink"})

        cv2.putText(frame, f"FPS: {fps:.1f} BLINK: {blink_count}", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
        if WS_CLIENTS and (now - last_frame_send_time) >= (1.0 / WEBCAM_STREAM_FPS):
            try:
                small = cv2.resize(frame, WEBCAM_STREAM_SIZE)
                _, jpg = cv2.imencode(".jpg", small, [cv2.IMWRITE_JPEG_QUALITY, 75])
                b64_str = base64.b64encode(jpg).decode("ascii")
                _broadcast_json({"type": "frame", "data": b64_str})
                last_frame_send_time = now
            except Exception:
                pass
        cv2.imshow("Gaze Tracker", frame)
        if cv2.waitKey(1) & 0xFF == ord('q'): break

    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()