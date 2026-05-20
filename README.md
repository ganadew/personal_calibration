# Focus S2 — macOS .dmg 배포 (Next.js + Electron + Python)

## 사전 준비

- macOS에서 빌드하는 것을 가정합니다.
- **앱 아이콘(.icns)** 은 `frontend/public/images/logo.png` 를 변환합니다. 최초 1회(또는 로고 변경 후):

```bash
cd frontend
bash scripts/generate-logo-icns.sh
```

생성물: `frontend/public/images/logo.icns` (electron-builder `mac.icon` 에 사용)

## 전체 빌드 순서

1. **Python 백엔드(PyInstaller, onefile)**

   ```bash
   cd backend
   pip install pyinstaller
   pyinstaller build_backend.spec
   ```

   실행 파일: `backend/dist/core_only`  
   (백엔드 폴더에서 `core_only.py`, `global_model.json`, `face_landmarker.task`, `gaze_pipeline.py` 기준으로 동작합니다.)

2. **프론트엔드 + Electron 패키징**

   ```bash
   cd frontend
   npm install
   npm run build:all
   ```

   `build:all` 은 `next build` 후 [Next standalone 안내](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)에 따라 `public` 과 `.next/static` 을 `.next/standalone/` 에 복사한 뒤 `electron-builder` 를 실행합니다. (요청하신 `next build && electron-builder` 만으로는 정적 자산이 빠질 수 있어 이 단계를 포함했습니다.)

3. **결과물**

   - `.dmg` 파일: `frontend/dist/` 폴더에 생성됩니다.

## 개발 모드 (Electron + Next dev)

```bash
cd frontend
NODE_ENV=development npm run electron:dev
```

`main.js` 는 `process.env.NODE_ENV === "development"` 일 때만 내장 Python/Next 서버 기동을 건너뜁니다. `NODE_ENV` 를 비우면 프로덕션 분기가 돌아가 `next dev` 와 포트가 겹칠 수 있으므로 위처럼 설정하는 것을 권장합니다.
