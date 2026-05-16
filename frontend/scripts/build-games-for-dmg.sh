#!/usr/bin/env bash
# 게임 디렉터리(frontend/game/*) 원본 그대로: dist/out + 각 게임 public/까지 병합 후,
# iframe 배포 경로(/games/<이름>/)에 맞게 /assets/ 참조 치환
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

# 정적 번들 안의 문자열 경로 치환: /assets/ → /games/<slug>/assets/ (이미 붙어 있으면 생략)
rewrite_assets_refs() {
  local dest="$1"
  local prefix="$2"
  export GAME_ASSET_PREFIX="$prefix"
  find "$dest" -type f \
    \( -name "*.html" -o -name "*.js" -o -name "*.css" -o -name "*.txt" -o -name "*.svg" \) \
    ! -path "*/node_modules/*" -print0 |
    xargs -0 perl -pi -e '
      BEGIN { $p = $ENV{GAME_ASSET_PREFIX} || "" }
      next if $p eq "";
      s#(?<!\Q$p\E)/assets/#$p/assets/#g;
    '
}

# dist/out 복사 후, 소스 게임 폴더의 public 디렉터리를 통째로 덮어 합침(UI·폰트·PNG·textures 등 빠짐 방지)
copy_game_bundle() {
  local slug="$1" # tennis_h | diary_y | cake_s
  local src_bundle="$2"
  local dest="$ROOT/public/games/$slug"
  rm -rf "$dest"
  mkdir -p "$dest"
  cp -R "$src_bundle/." "$dest/"
  if [[ -d "$ROOT/game/$slug/public" ]]; then
    mkdir -p "$dest"
    cp -R "$ROOT/game/$slug/public/." "$dest/"
  fi
}

build_tennis() {
  (cd "$ROOT/game/tennis_h" && npm install --no-fund --no-audit && GAME_STATIC_BASE=/games/tennis_h/ npm run build)
  copy_game_bundle tennis_h "$ROOT/game/tennis_h/dist"
  rewrite_assets_refs "$ROOT/public/games/tennis_h" "/games/tennis_h"
}

build_cake() {
  (cd "$ROOT/game/cake_s" && npm install --no-fund --no-audit && GAME_INTEGRATION_BUILD=1 npm run build)
  copy_game_bundle cake_s "$ROOT/game/cake_s/out"
  find "$ROOT/public/games/cake_s" -type f \
    \( -name "*.html" -o -name "*.js" -o -name "*.css" -o -name "*.txt" \) \
    ! -path "*/node_modules/*" -print0 |
    xargs -0 perl -pi -e 's#(?<!/games/cake_s)/assets/#/games/cake_s/assets/#g'
}

build_diary() {
  (cd "$ROOT/game/diary_y" && npm install --no-fund --no-audit && GAME_STATIC_BASE=/games/diary_y/ npm run build)
  copy_game_bundle diary_y "$ROOT/game/diary_y/dist"
  rewrite_assets_refs "$ROOT/public/games/diary_y" "/games/diary_y"
}

build_tennis
build_cake
build_diary
echo "Games (dist + 각 game/public) built into $ROOT/public/games/"
