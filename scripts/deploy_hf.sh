#!/usr/bin/env bash
# Build the static site and deploy dist/ to the Hugging Face Static Space.
# Usage: make deploy-hf   (or: BUILD=0 scripts/deploy_hf.sh to push an existing dist/)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SPACE="KpihX/sciencurious"
SPACE_URL="https://huggingface.co/spaces/KpihX/sciencurious"
EXPORT="$ROOT/.hf-deploy"

cd "$ROOT"
if [[ "${BUILD:-1}" != "0" ]]; then
  npm --prefix site run build
fi

rm -rf "$EXPORT"
mkdir -p "$EXPORT"
cp -a "$ROOT/dist/." "$EXPORT/"

cat > "$EXPORT/README.md" <<'EOF'
---
title: ScienCurious — Visual Science & Math
short_description: Visual articles on math, physics, CS and AI
emoji: 🔬
colorFrom: purple
colorTo: indigo
sdk: static
pinned: false
license: cc-by-4.0
---

# 🔬 ScienCurious

Intuitive visual articles on mathematics, physics, computer science and AI — 184+ illustrated articles with KaTeX math, diagrams and interactive visualizations.

- Facebook Page: [ScienCurious](https://www.facebook.com/profile.php?id=61598208715765)
- Source: [github.com/kpihx-labs/sciencurious](https://github.com/kpihx-labs/sciencurious)
- Also on [GitHub Pages](https://kpihx-labs.github.io/sciencurious/)

Built with Vite + remark/rehype + KaTeX + Mermaid + D3.
EOF

echo "--> Deploying $EXPORT to $SPACE_URL"
hf upload "$SPACE" "$EXPORT" . \
  --repo-type=space \
  --delete='*' \
  --commit-message="Deploy ScienCurious static site" \
  --commit-description="Built from dist/ with Vite + remark/rehype + KaTeX + Mermaid + D3"

echo "--> Live: $SPACE_URL"
