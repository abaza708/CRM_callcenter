@echo off
setlocal enabledelayedexpansion

REM Navigate to the project directory
cd /d "%~dp0"

REM Check for Bun
where bun >nul 2>nul
if %errorlevel%==0 (
  set HAS_BUN=1
) else (
  set HAS_BUN=0
)

REM Install dependencies with Bun or npm
if %HAS_BUN%==1 (
  echo Bun detected. Installing dependencies with bun install...
  bun install
  if errorlevel 1 (
    echo bun install failed. Please ensure you are online and try again.
    pause
    exit /b 1
  )
) else (
  echo Bun not found. Falling back to npm install...
  npm install
  if errorlevel 1 (
    echo npm install failed. Please ensure you are online and try again.
    pause
    exit /b 1
  )
)

REM Start the backend server
set PORT=4000
if %HAS_BUN%==1 (
  start "CRM Backend" cmd /k "set PORT=%PORT%&& bun dev"
) else (
  start "CRM Backend" cmd /k "set PORT=%PORT%&& node server.js"
)

echo Waiting for backend to start...
timeout /t 3 >nul

REM Open the frontend in the default browser
start "" "http://localhost:%PORT%/index.html"

echo Backend is running in the CRM Backend window. Press Ctrl+C in that window to stop the server.
endlocal
