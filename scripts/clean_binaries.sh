#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

# Remove generated archives and other binary artifacts that can block pushes.
find "$ROOT_DIR" -maxdepth 2 -name "*.zip" -print -exec rm -f {} +
find "$ROOT_DIR" -name "*.db" -type f -print -exec rm -f {} +
rm -f "$ROOT_DIR/crm_callcenter_bundle.zip"
rm -f "$ROOT_DIR/bun.lockb"

# Optionally clean dependencies (untracked but sometimes large).
rm -rf "$ROOT_DIR/node_modules"

printf "Binary artifacts removed. Run 'git status' to confirm a clean tree.\n"
