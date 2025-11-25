@echo off
setlocal enabledelayedexpansion

pushd %~dp0..

REM Remove generated archives and other binary artifacts that can block pushes.
for /r %%F in (*.zip) do (
  echo Deleting %%F
  del /f /q "%%F"
)
for /r %%F in (*.db) do (
  echo Deleting %%F
  del /f /q "%%F"
)
if exist crm_callcenter_bundle.zip del /f /q crm_callcenter_bundle.zip
if exist bun.lockb del /f /q bun.lockb

REM Optionally clean dependencies (untracked but sometimes large).
if exist node_modules rd /s /q node_modules

echo Binary artifacts removed. Run "git status" to confirm a clean tree.

popd
endlocal
