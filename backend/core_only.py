# -*- coding: utf-8 -*-
import base64
import csv
import cv2
import os
import sys

from dotenv import load_dotenv
load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))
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
from sklearn.linear_model import Ridge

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
)

# ---------------------------
# 설정값
# ---------------------------
# macOS: 맥북 내장 카메라 우선 (인덱스 1), iPhone 연속성 카메라(0) 대신
CAM_INDEX = 0 if platform.system() == "Darwin" else 0
BLINK_TH = 0.20
BLINK_COOLDOWN_SEC = 0.35
WEBCAM_STREAM_FPS = 12  # 웹캠 프론트 전송 FPS (대역폭 절약)
WEBCAM_STREAM_SIZE = (320, 240)  # 전송 해상도

def _env_flag(name: str, default: bool = False) -> bool:
    v = os.environ.get(name)
    if v is None:
        return default
    return str(v).strip().lower() in {"1", "true", "yes", "on"}

# 저부하 모드: 기본 OFF(기존 동작 유지), 필요 시 환경변수로 ON
# - GAZE_LOW_LOAD_MODE=1
# - GAZE_TRACK_EVERY_N_FRAMES=2 (예: 2면 2프레임마다 추적 1회)
# - GAZE_WEBCAM_STREAM=0 (프론트 미리보기 프레임 전송 끔)
# - GAZE_WEBCAM_JPEG_QUALITY=60
LOW_LOAD_MODE = _env_flag("GAZE_LOW_LOAD_MODE", False)
TRACK_EVERY_N_FRAMES = max(1, int(os.environ.get("GAZE_TRACK_EVERY_N_FRAMES", "2" if LOW_LOAD_MODE else "1")))
ENABLE_WEBCAM_STREAM = _env_flag("GAZE_WEBCAM_STREAM", not LOW_LOAD_MODE)
WEBCAM_STREAM_JPEG_QUALITY = max(30, min(95, int(os.environ.get("GAZE_WEBCAM_JPEG_QUALITY", "60" if LOW_LOAD_MODE else "75"))))

WS_CLIENTS = set()
WS_LOOP = None  # WebSocket 서버 스레드의 이벤트 루프 (다른 스레드에서 브로드캐스트용)
WS_HOST = "0.0.0.0"  # 모든 인터페이스에서 수신 (localhost, 172.x 등)
WS_PORT = 8765

# 프론트 /game 의 무거운 mp4 재생 구간 등에서 True → 얼굴/시선 추적·전송 생략 (CPU 여유)
_tracking_pause_lock = threading.Lock()
tracking_paused = False

gaze_calibrator = None
gaze_smoother = None
CALIBRATION_CSV_PATH = "calibration_data.csv"
_SAVE_EXECUTOR = ThreadPoolExecutor(max_workers=2)  # DB/CSV 저장을 별도 스레드에서 실행
FOLLOW_TARGET_CSV_PATH = "calibration_samples.csv"  # target, gaze, head, lighting, screen 저장

# DB 설정 (공통 DB)
DB_CONFIG = {
    "host": os.environ.get("DB_HOST", "ganadew.cvy4keuayqxj.ap-southeast-2.rds.amazonaws.com"),
    "port": int(os.environ.get("DB_PORT", "3306")),
    "database": os.environ.get("DB_NAME", "als_db"),
    "user": os.environ.get("DB_USER", "admin"),
    "password": os.environ.get("DB_PASSWORD", "hysdew333"),
}

# 메인 루프에서 매 프레임 갱신 → WebSocket 핸들러에서 샘플 저장 시 참조
_latest_env = {
    "head_yaw": 0.0, "head_pitch": 0.0, "head_roll": 0.0,
    "lighting_level": 0.0, "lighting_std": 0.0,
}

# Global model + personal calibration state
_GLOBAL_MODEL_PATH = os.path.join(os.path.dirname(__file__), "global_model.json")
if not os.path.isfile(_GLOBAL_MODEL_PATH):
    print(f"❌ global model 파일이 없습니다: {_GLOBAL_MODEL_PATH}")
    sys.exit(1)

try:
    with open(_GLOBAL_MODEL_PATH, "r", encoding="utf-8") as _f:
        _global_model_json = json.load(_f)
except Exception as _e:
    print(f"❌ global model 로드 실패: {_e}")
    sys.exit(1)

_scaler_mean = np.array(_global_model_json.get("scaler_mean", []), dtype=float)
_scaler_scale = np.array(_global_model_json.get("scaler_scale", []), dtype=float)
_weights_x = np.array(_global_model_json.get("target_x_weights", []), dtype=float)
_weights_y = np.array(_global_model_json.get("target_y_weights", []), dtype=float)
_intercept_x = float(_global_model_json.get("target_x_intercept", 0.0))
_intercept_y = float(_global_model_json.get("target_y_intercept", 0.0))

if len(_scaler_mean) != 7 or len(_scaler_scale) != 7 or len(_weights_x) != 7 or len(_weights_y) != 7:
    print("❌ global model 형식 오류: scaler/weight 길이는 7이어야 합니다.")
    sys.exit(1)

_safe_scaler_scale = np.where(np.abs(_scaler_scale) < 1e-12, 1.0, _scaler_scale)

_calib_global_preds = []
_calib_targets = []
_personal_model = None
_latest_gaze = {"x": 0.0, "y": 0.0}

def _global_predict(gaze_x, gaze_y, head_yaw, head_pitch, head_roll, lighting_level, lighting_std):
    raw = np.array([
        float(gaze_x), float(gaze_y),
        float(head_yaw), float(head_pitch), float(head_roll),
        float(lighting_level), float(lighting_std),
    ], dtype=float)
    scaled = (raw - _scaler_mean) / _safe_scaler_scale
    pred_x = float(np.dot(scaled, _weights_x) + _intercept_x)
    pred_y = float(np.dot(scaled, _weights_y) + _intercept_y)
    return pred_x, pred_y

def _compute_lighting(rgb, face_bbox, frame_w, frame_h):
    """얼굴 영역 밝기 평균(level)과 표준편차(std) 계산."""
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
        global tracking_paused, _personal_model, _calib_global_preds, _calib_targets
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
                            # DB/CSV 저장을 별도 스레드에서 실행 → WebSocket 이벤트 루프 블로킹 방지
                            def _do_save():
                                _save_calibration_samples(samples, source, sw, sh)
                                # DB 저장은 Next.js API /api/calibration-samples에서 처리 (공통 DB 연결)
                            _SAVE_EXECUTOR.submit(_do_save)
                    elif msg.get("type") == "tracking_pause":
                        with _tracking_pause_lock:
                            tracking_paused = bool(msg.get("paused", True))
                    elif msg.get("type") == "personal_calib_point":
                        tx = float(msg.get("targetX", 0.0))
                        ty = float(msg.get("targetY", 0.0))
                        gx_raw = float(_latest_gaze.get("x", 0.0))
                        gy_raw = float(_latest_gaze.get("y", 0.0))
                        hy = float(_latest_env.get("head_yaw", 0.0))
                        hp = float(_latest_env.get("head_pitch", 0.0))
                        hr = float(_latest_env.get("head_roll", 0.0))
                        ll = float(_latest_env.get("lighting_level", 0.0))
                        ls = float(_latest_env.get("lighting_std", 0.0))

                        gpx, gpy = _global_predict(gx_raw, gy_raw, hy, hp, hr, ll, ls)
                        _calib_global_preds.append([float(gpx), float(gpy)])
                        _calib_targets.append([float(tx), float(ty)])

                        await _broadcast_json_async({
                            "type": "personal_calib_progress",
                            "collected": len(_calib_global_preds),
                        })

                        if len(_calib_global_preds) >= 5:
                            X = np.array(_calib_global_preds, dtype=float)
                            Y = np.array(_calib_targets, dtype=float)
                            model = Ridge(alpha=0.1)
                            model.fit(X, Y)
                            _personal_model = model

                            pred = model.predict(X)
                            errs = np.sqrt(np.sum((pred - Y) ** 2, axis=1))
                            mean_err = float(np.mean(errs)) if errs.size > 0 else 0.0
                            max_err = float(np.max(errs)) if errs.size > 0 else 0.0

                            _calib_global_preds = []
                            _calib_targets = []

                            await _broadcast_json_async({
                                "type": "personal_calib_complete",
                                "mean_error": mean_err,
                                "max_error": max_err,
                            })
                    elif msg.get("type") == "personal_calib_reset":
                        _calib_global_preds = []
                        _calib_targets = []
                        _personal_model = None
                        await _broadcast_json_async({"type": "personal_calib_reset_ok"})
                except: pass
        finally:
            WS_CLIENTS.discard(websocket)

    def _run():
        global WS_LOOP
        async def _start_server():
            async with websockets.serve(_ws_handler, WS_HOST, WS_PORT) as server:
                print(f"WebSocket 서버 시작: ws://{WS_HOST}:{WS_PORT}")
                await asyncio.Future()  # 영원히 대기

        loop = asyncio.new_event_loop()
        WS_LOOP = loop
        asyncio.set_event_loop(loop)
        loop.run_until_complete(_start_server())

    threading.Thread(target=_run, daemon=True).start()

def _save_calibration_samples(samples, source="unknown", screen_width=1920, screen_height=1080):
    """캘리브레이션 샘플 저장: target, gaze, head_pose, lighting, screen."""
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
    """캘리브레이션 샘플을 DB calibration, calibration_points 테이블에 저장. users 화면 크기도 업데이트."""
    if not samples:
        return
    env = _latest_env
    try:
        conn = pymysql.connect(**DB_CONFIG)
        try:
            with conn.cursor() as cur:
                # 풀스크린 크기(캘리브레이션 시점)를 users 테이블에 반영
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
    # 메인 스레드(cv2)에서 호출되므로, WebSocket 서버 루프에 전송 작업 예약
    asyncio.run_coroutine_threadsafe(_send(), WS_LOOP)

# ---------------------------
# 눈 관련 계산 (EAR) 및 랜드마크
# ---------------------------
LEFT_EYE_PTS = [33, 133, 159, 145] # outer, inner, top, bottom
RIGHT_EYE_PTS = [362, 263, 386, 374]

def dist(a, b): return np.linalg.norm(np.array(a) - np.array(b))

def eye_ratio(landmarks, eye_indices, w, h):
    def pt(idx): return (landmarks[idx].x * w, landmarks[idx].y * h)
    v = dist(pt(eye_indices[2]), pt(eye_indices[3])) # top to bottom
    hor = dist(pt(eye_indices[0]), pt(eye_indices[1])) # outer to inner
    return v / (hor + 1e-6)

# ---------------------------
# 메인 루프
# ---------------------------
def main():
    global gaze_calibrator, gaze_smoother
    calibrator = GazeCalibrator(mapping_method="regression")
    gaze_calibrator = calibrator
    gaze_smoother = GazeSmoother()
    start_ws_server_in_background(calibrator)

    # macOS: CAP_AVFOUNDATION으로 맥북 내장 카메라 우선 선택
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

    base_options = python.BaseOptions(model_asset_path="face_landmarker.task")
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
    print(
        f"[perf] low_load={LOW_LOAD_MODE}, track_every_n_frames={TRACK_EVERY_N_FRAMES}, "
        f"webcam_stream={ENABLE_WEBCAM_STREAM}, jpeg_quality={WEBCAM_STREAM_JPEG_QUALITY}"
    )
    frame_counter = 0

    while True:
        frame_counter += 1
        ok, frame = cap.read()
        if not ok: break

        frame = cv2.flip(frame, 1)
        h, w = frame.shape[:2]
        now = time.time()

        with _tracking_pause_lock:
            paused = tracking_paused
        if paused:
            # MediaPipe/시선 전송 생략 — 영상 재생 등 부하 구간에서 메인 스레드·GPU 여유 확보
            time.sleep(0.02)
            now = time.time()
            cv2.putText(
                frame,
                "TRACKING PAUSED",
                (20, 80),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.7,
                (180, 180, 0),
                2,
            )
            fps = 1.0 / max(now - prev_time, 1e-6)
            prev_time = now
            cv2.putText(frame, f"FPS: {fps:.1f} BLINK: {blink_count}", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
            cv2.imshow("Gaze Tracker", frame)
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break
            continue

        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        should_run_tracking = (frame_counter % TRACK_EVERY_N_FRAMES == 0)
        res = None
        if should_run_tracking:
            mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
            res = landmarker.detect_for_video(mp_image, int(time.time() * 1000))
        fps = 1.0 / max(now - prev_time, 1e-6)
        prev_time = now
        status = "NO FACE" if should_run_tracking else "TRACK SKIP (LOW LOAD)"

        if res and res.face_landmarks:
            lm = res.face_landmarks[0]
            face_bbox = get_face_bbox_from_landmarks(lm)
            hp = get_head_pose(lm, w, h)
            if hp:
                _latest_env["head_yaw"], _latest_env["head_pitch"], _latest_env["head_roll"] = hp
            lev, lstd = _compute_lighting(rgb, face_bbox, w, h)
            _latest_env["lighting_level"], _latest_env["lighting_std"] = lev, lstd

            # --- [시각화] 눈 좌표에 초록색 점 찍기 ---
            for idx in (LEFT_EYE_PTS + RIGHT_EYE_PTS):
                p = lm[idx]
                cv2.circle(frame, (int(p.x * w), int(p.y * h)), 2, (0, 255, 0), -1)

            r1 = eye_ratio(lm, LEFT_EYE_PTS, w, h)
            r2 = eye_ratio(lm, RIGHT_EYE_PTS, w, h)
            ratio = (r1 + r2) / 2.0
            status = f"EAR: {ratio:.3f}"

            # Pupil & Gaze 로직
            pupil_xy = get_pupil_position(lm)
            if pupil_xy:
                px, py = normalize_to_face_relative(pupil_xy[0], pupil_xy[1], face_bbox)

                def _predict_final_gaze(raw_px, raw_py):
                    global _personal_model
                    _latest_gaze["x"] = float(raw_px)
                    _latest_gaze["y"] = float(raw_py)
                    hy = float(_latest_env.get("head_yaw", 0.0))
                    hp = float(_latest_env.get("head_pitch", 0.0))
                    hr = float(_latest_env.get("head_roll", 0.0))
                    ll = float(_latest_env.get("lighting_level", 0.0))
                    ls = float(_latest_env.get("lighting_std", 0.0))
                    gx, gy = _global_predict(float(raw_px), float(raw_py), hy, hp, hr, ll, ls)
                    if _personal_model is not None:
                        result = _personal_model.predict([[float(gx), float(gy)]])[0]
                        final_x, final_y = float(result[0]), float(result[1])
                    else:
                        final_x, final_y = float(gx), float(gy)
                    return final_x, final_y

                if gaze_calibrator.is_collecting:
                    res_c = gaze_calibrator.add_gaze_sample(px, py)
                    if res_c == "next":
                        ni = gaze_calibrator.current_index
                        _broadcast_json({"type": "calibration_show_point", "index": ni, "normX": CALIBRATION_POINTS_NORM[ni][0], "normY": CALIBRATION_POINTS_NORM[ni][1]})
                    elif res_c == "complete":
                        gaze_smoother.reset()
                        if CALIBRATION_CSV_PATH: gaze_calibrator.save_calibration_csv(CALIBRATION_CSV_PATH)
                        _broadcast_json({"type": "calibration_complete"})
                    # 캘리브레이션 중에도 시선 좌표 전송 (프론트에서 점 이동 확인용)
                    final_x, final_y = _predict_final_gaze(px, py)
                    ox, oy = gaze_smoother.update(
                        max(0.0, min(1.0, float(final_x))),
                        max(0.0, min(1.0, float(final_y))),
                    )
                    _broadcast_json({
                        "type": "gaze",
                        "x": float(ox),
                        "y": float(oy),
                        "head_yaw": float(_latest_env.get("head_yaw", 0.0)),
                        "head_pitch": float(_latest_env.get("head_pitch", 0.0)),
                        "head_roll": float(_latest_env.get("head_roll", 0.0)),
                    })
                elif gaze_calibrator.has_valid_model():
                    final_x, final_y = _predict_final_gaze(px, py)
                    ox, oy = gaze_smoother.update(
                        max(0.0, min(1.0, float(final_x))),
                        max(0.0, min(1.0, float(final_y))),
                    )
                    _broadcast_json({
                        "type": "gaze",
                        "x": float(max(0, min(1, ox))),
                        "y": float(max(0, min(1, oy))),
                        "head_yaw": float(_latest_env.get("head_yaw", 0.0)),
                        "head_pitch": float(_latest_env.get("head_pitch", 0.0)),
                        "head_roll": float(_latest_env.get("head_roll", 0.0)),
                    })
                else:
                    # 캘리브레이션 없을 때 fallback: 얼굴 기준 좌표 전송 (대략적, 스무딩 적용)
                    final_x, final_y = _predict_final_gaze(px, py)
                    ox, oy = gaze_smoother.update(
                        max(0.0, min(1.0, float(final_x))),
                        max(0.0, min(1.0, float(final_y))),
                    )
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
        # 웹캠 프레임 WebSocket으로 프론트에 전송 (얼굴 미리보기용)
        if ENABLE_WEBCAM_STREAM and WS_CLIENTS and (now - last_frame_send_time) >= (1.0 / WEBCAM_STREAM_FPS):
            try:
                small = cv2.resize(frame, WEBCAM_STREAM_SIZE)
                _, jpg = cv2.imencode(".jpg", small, [cv2.IMWRITE_JPEG_QUALITY, WEBCAM_STREAM_JPEG_QUALITY])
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