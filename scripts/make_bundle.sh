#!/usr/bin/env bash
set -euo pipefail
OUTPUT="${1:-crm_callcenter_bundle.zip}"

git archive --format=zip -o "$OUTPUT" HEAD

cat <<MSG
Created bundle: $OUTPUT
- The file is ignored by git (see .gitignore) so it won't block pushes.
- Share the zip manually or regenerate it anytime with this script.
MSG
