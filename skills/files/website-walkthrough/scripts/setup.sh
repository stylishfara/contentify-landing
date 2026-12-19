#!/usr/bin/env bash
# Create a new walkthrough project from the skill template.
# Usage: bash setup.sh <project-folder>
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: bash setup.sh <project-folder>" >&2
  exit 1
fi

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$1"

if [ -e "$DEST" ]; then
  echo "$DEST already exists. Pick another name or remove it first." >&2
  exit 1
fi

cp -R "$SKILL_DIR/template" "$DEST"
mkdir -p "$DEST/public/captures" "$DEST/out"
cd "$DEST"

echo "Installing dependencies..."
npm install --no-audit --no-fund

echo "Downloading Chromium for capture..."
npx playwright install chromium

echo "Preparing Remotion's browser..."
npx remotion browser ensure || echo "Remotion browser download failed. It will retry at render time."

echo
echo "Project ready in: $(pwd)"
