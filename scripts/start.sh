#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ ! -x node_modules/.bin/vite || ! -x .venv/bin/python ]]; then
  bash scripts/setup.sh
fi
exec npm run dev -- --host 0.0.0.0 --port "${PORT:-3000}" --strictPort
