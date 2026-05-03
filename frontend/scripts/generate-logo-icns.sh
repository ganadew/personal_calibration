#!/usr/bin/env bash
# logo.png → logo.icns (macOS sips + iconutil)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOGO_PNG="${SCRIPT_DIR}/../public/images/logo.png"
OUT_ICNS="${SCRIPT_DIR}/../public/images/logo.icns"
# 프로젝트 내부 임시 디렉터리 (일부 환경에서 /var/folders + iconutil 조합이 실패할 수 있음)
WORKDIR="$(mktemp -d "${SCRIPT_DIR}/icns-build.XXXXXX")"
ICONSET="${WORKDIR}/logo.iconset"
trap 'rm -rf "$WORKDIR"' EXIT

if [[ ! -f "$LOGO_PNG" ]]; then
  echo "error: missing $LOGO_PNG" >&2
  exit 1
fi

mkdir -p "$ICONSET"
# iconutil 유효한 .iconset 은 표준 해상도 세트가 필요함 (512@2x 누락 시 Invalid Iconset)
sips -z 16 16 "$LOGO_PNG" --out "${ICONSET}/icon_16x16.png"
sips -z 32 32 "$LOGO_PNG" --out "${ICONSET}/icon_16x16@2x.png"
sips -z 32 32 "$LOGO_PNG" --out "${ICONSET}/icon_32x32.png"
sips -z 64 64 "$LOGO_PNG" --out "${ICONSET}/icon_32x32@2x.png"
sips -z 128 128 "$LOGO_PNG" --out "${ICONSET}/icon_128x128.png"
sips -z 256 256 "$LOGO_PNG" --out "${ICONSET}/icon_128x128@2x.png"
sips -z 256 256 "$LOGO_PNG" --out "${ICONSET}/icon_256x256.png"
sips -z 512 512 "$LOGO_PNG" --out "${ICONSET}/icon_256x256@2x.png"
sips -z 512 512 "$LOGO_PNG" --out "${ICONSET}/icon_512x512.png"
sips -z 1024 1024 "$LOGO_PNG" --out "${ICONSET}/icon_512x512@2x.png"
iconutil -c icns "$ICONSET" -o "$OUT_ICNS"

echo "wrote $OUT_ICNS"
