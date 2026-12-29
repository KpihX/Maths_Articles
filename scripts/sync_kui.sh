#!/usr/bin/env bash
# Sync the canonical pi-ui foundation into ScienCurious.
# Source: ~/Labs/KpihX-Labs/pi-ui (or ~/.agents/skills/k-ui/assets/pi-ui submodule)
# Usage: scripts/sync_kui.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [[ -z "${PI_UI:-}" ]]; then
  if [[ -d "$HOME/Labs/KpihX-Labs/pi-ui" ]]; then
    PI_UI="$HOME/Labs/KpihX-Labs/pi-ui"
  else
    PI_UI="$HOME/.agents/skills/k-ui/assets/pi-ui"
  fi
fi

mkdir -p "$ROOT/assets/shapes" "$ROOT/site/src/k-ui"

cp -a "$PI_UI/logos/sciencurious.svg" "$ROOT/assets/sciencurious.svg"
cp -a "$PI_UI/exports/logos/sciencurious-dark.png" "$ROOT/assets/sciencurious-dark.png"
cp -a "$PI_UI/exports/logos/sciencurious-light.png" "$ROOT/assets/sciencurious-light.png"
cp -a "$PI_UI/exports/banners/banner-sciencurious.png" "$ROOT/assets/banner-sciencurious.png"
cp -a "$PI_UI/pi/shapes/pi.svg" "$ROOT/assets/shapes/pi.svg"
cp -a "$PI_UI/tokens/tokens.css" "$ROOT/assets/k-ui-tokens.css"

cp -a "$PI_UI/tokens/tokens.css" "$ROOT/site/src/k-ui/tokens.css"
cp -a "$PI_UI/css/primitives.css" "$ROOT/site/src/k-ui/primitives.css"
cp -a "$PI_UI/pi/pi-field.ts" "$ROOT/site/src/k-ui/pi-field.ts"
cp -a "$PI_UI/icons/icons.json" "$ROOT/site/src/k-ui/icons.json"

"$ROOT/site/node_modules/.bin/esbuild" "$PI_UI/pi/pi-field.ts" \
  --bundle --format=esm --minify --target=es2020 \
  --outfile="$ROOT/assets/pi-field.js"

python3 - "$ROOT" <<'PY'
import sys
from pathlib import Path
from PIL import Image
root = Path(sys.argv[1])
im = Image.open(root / 'assets/banner-sciencurious.png').convert('RGB')
im.thumbnail((720, 405), Image.Resampling.LANCZOS)
im.save(root / 'assets/banner-sciencurious-sm.png', optimize=True)
PY

echo "--> pi-ui foundation synced from $PI_UI"
