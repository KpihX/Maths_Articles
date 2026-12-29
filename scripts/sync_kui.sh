#!/usr/bin/env bash
# Sync the canonical k-ui foundation into ScienCurious.
# Source of truth: ~/Labs/KpihX-Labs/k-ui/ (@kpihx/k-ui)
# Usage: scripts/sync_kui.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
KUI="${KUI:-$HOME/Labs/KpihX-Labs/k-ui}"

mkdir -p "$ROOT/assets/shapes" "$ROOT/site/src/k-ui"

cp -a "$KUI/logos/sci.svg" "$ROOT/assets/sci.svg"
cp -a "$KUI/exports/logos/sci-dark.png" "$ROOT/assets/sci-dark.png"
cp -a "$KUI/exports/logos/sci-light.png" "$ROOT/assets/sci-light.png"
cp -a "$KUI/exports/banners/banner-sciencurious.png" "$ROOT/assets/banner-sciencurious.png"
cp -a "$KUI/pi/shapes/pi.svg" "$ROOT/assets/shapes/pi.svg"
cp -a "$KUI/tokens/tokens.css" "$ROOT/assets/k-ui-tokens.css"

cp -a "$KUI/tokens/tokens.css" "$ROOT/site/src/k-ui/tokens.css"
cp -a "$KUI/css/primitives.css" "$ROOT/site/src/k-ui/primitives.css"
cp -a "$KUI/pi/pi-field.ts" "$ROOT/site/src/k-ui/pi-field.ts"
cp -a "$KUI/icons/icons.json" "$ROOT/site/src/k-ui/icons.json"

"$ROOT/site/node_modules/.bin/esbuild" "$KUI/pi/pi-field.ts" \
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

echo "--> k-ui foundation synced from $KUI"
