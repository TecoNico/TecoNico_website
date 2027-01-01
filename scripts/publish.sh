#!/usr/bin/env bash
# Builds the site, commits the result to the "live" branch and updates the server.
# Usage: DEPLOY_HOST=<ssh host> scripts/publish.sh
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
commit=$(git rev-parse --short HEAD)
tree=$(mktemp -d)
trap 'git worktree remove --force "$tree"' EXIT
git fetch -q origin live 2>/dev/null && git branch -f live FETCH_HEAD || true
if git rev-parse -q --verify live >/dev/null; then git worktree add -q "$tree" live
else git worktree add -q --orphan -b live "$tree"; fi
rm -rf "$tree/site"
cp -r dist "$tree/site"
git -C "$tree" add -A
git -C "$tree" diff --cached --quiet || git -C "$tree" commit -qm "Publish $commit"
git -C "$tree" push -q origin live
if [ -n "${DEPLOY_HOST:-}" ]; then ssh "$DEPLOY_HOST" 'git -C /var/www/teconico pull -q --ff-only && git -C /var/www/teconico log -1 --oneline'; fi
