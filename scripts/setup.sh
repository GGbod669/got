#!/usr/bin/env bash
# Run from any directory. Keep all project dependencies inside this checkout.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 --version
node --version
npm run setup
.venv/bin/python examples/chongqing.py
npm run check
