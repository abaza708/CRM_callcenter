@echo off
set OUTPUT=%1
if "%OUTPUT%"=="" set OUTPUT=crm_callcenter_bundle.zip

if not exist .git (
  echo This script must be run from the repository root.
  exit /b 1
)

git archive --format=zip -o "%OUTPUT%" HEAD
if %errorlevel% neq 0 (
  echo Failed to create archive. Ensure git is installed and available in PATH.
  exit /b 1
)

echo Created bundle: %OUTPUT%
echo - Files with ^*.zip are ignored by git (.gitignore) so pushes stay binary-free.
echo - You can share the zip manually or recreate it anytime with this script.
