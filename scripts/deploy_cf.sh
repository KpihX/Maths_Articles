#!/usr/bin/env bash
# Deploy ScienCurious built dist/ to Cloudflare Pages directly.
# Run through the Vault token gate:
#   zsh -lic 'with-env bash scripts/deploy_cf.sh'
# Account ID is public; CLOUDFLARE_API_TOKEN is injected from $CF_API_TOKEN
# by with-env and never printed or written to disk.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ACCOUNT_ID='5d0ff5e40bbc37baed99d3c7aacd0741'
PROJECT='sciencurious'
DOMAIN='science.kpihx-labs.com'
STAGE="${HOME}/.local/share/sciencurious/cf-publish"

if [[ -z "${CF_API_TOKEN:-}" && -z "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  echo "ERROR: Cloudflare API token not injected (run under with-env)." >&2
  exit 1
fi
export CLOUDFLARE_ACCOUNT_ID="$ACCOUNT_ID"
export CLOUDFLARE_API_TOKEN="${CF_API_TOKEN:-$CLOUDFLARE_API_TOKEN}"

# Build clean dist/
(cd "$ROOT" && make build)

# Cloudflare Pages caps single assets at 25 MiB. The single oversized source PDF
# is redirected to the HF Static Space via dist/_redirects.
rm -rf "$STAGE"
mkdir -p "$STAGE"
python3 - "$ROOT/dist" "$STAGE" <<'PY'
import os, shutil, sys
src, dst = sys.argv[1], sys.argv[2]
limit = 24 * 1024 * 1024
skipped = []
count = 0
for root, dirs, files in os.walk(src):
    rel = os.path.relpath(root, src)
    target = dst if rel == '.' else os.path.join(dst, rel)
    os.makedirs(target, exist_ok=True)
    for name in files:
        s = os.path.join(root, name)
        size = os.path.getsize(s)
        if size > limit:
            skipped.append((os.path.relpath(s, src), round(size / 1048576, 1)))
            continue
        os.link(s, os.path.join(target, name))
        count += 1
print(f"  staged {count} assets, skipped {len(skipped)} oversized:", skipped)
PY

echo "--> Creating Cloudflare Pages project '$PROJECT' (if absent)"
# --force pins direct Pages creation (bypasses wrangler 4 delegation to Workers).
npx -y wrangler@4 pages project create "$PROJECT" --production-branch=main --force || true

echo "--> Deploying staged assets to '$PROJECT'"
npx -y wrangler@4 pages deploy "$STAGE" --project-name="$PROJECT" --branch=main

echo "--> Attaching custom domain '$DOMAIN'"
python3 - "$ACCOUNT_ID" "$PROJECT" "$DOMAIN" <<'PY'
import json, os, sys, urllib.request, urllib.error
account, project, domain = sys.argv[1:4]
token = os.environ['CLOUDFLARE_API_TOKEN']
base = f'https://api.cloudflare.com/client/v4/accounts/{account}/pages/projects/{project}/domains'
headers = {'Authorization': f'Bearer {token}', 'Content-Type': 'application/json'}
try:
    req = urllib.request.Request(base, data=json.dumps({'name': domain}).encode(), headers=headers, method='POST')
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.load(r)
    result = data.get('result') or {}
    print('  domain attached:', result.get('name'), 'status:', result.get('status'))
except urllib.error.HTTPError as e:
    body = e.read().decode('utf-8', errors='replace')
    try:
        errs = json.loads(body).get('errors', [])
    except Exception:
        errs = body[:200]
    print('  domain attach notice:', e.code, errs)
PY

# Ensure the proxied CNAME exists for Pages domain verification (idempotent).
if command -v flarectl >/dev/null 2>&1; then
  if ! flarectl dns list --zone kpihx-labs.com 2>&1 | grep -qi "$DOMAIN"; then
    flarectl dns create --zone kpihx-labs.com --name "$DOMAIN" \
      --type CNAME --content "$PROJECT.pages.dev" --proxy --ttl 1
  fi
fi

echo "--> Cloudflare Pages deployment complete"
