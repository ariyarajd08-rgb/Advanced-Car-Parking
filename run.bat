@echo off
setlocal enabledelayedexpansion

:: Define local paths
set "PROJECT_ROOT=%~dp0"
set "BIN_DIR=%PROJECT_ROOT%.bin"
set "NODE_DIR=%BIN_DIR%\node"
set "NODE_DIST_DIR=%NODE_DIR%\node-v20.11.1-win-x64"

:: Check if Node is already in the system PATH
where node >nul 2>&1
if %errorlevel% equ 0 (
    echo System Node.js detected.
    goto :start_app
)

:: Check if local Node is already installed
if exist "%NODE_DIST_DIR%\node.exe" (
    echo Local portable Node.js detected.
    set "PATH=%NODE_DIST_DIR%;%PATH%"
    goto :start_app
)

:: Install portable Node.js
echo Local Node.js not found. Installing portable Node.js v20.11.1...
if not exist "%BIN_DIR%" mkdir "%BIN_DIR%"
if not exist "%NODE_DIR%" mkdir "%NODE_DIR%"

echo Downloading Node.js zip...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Write-Host 'Downloading...'; Invoke-WebRequest -Uri 'https://nodejs.org/dist/v20.11.1/node-v20.11.1-win-x64.zip' -OutFile '%BIN_DIR%\node.zip'"

echo Extracting archive...
powershell -Command "Write-Host 'Extracting...'; Expand-Archive -Path '%BIN_DIR%\node.zip' -DestinationPath '%NODE_DIR%'"

echo Cleaning up installer...
del "%BIN_DIR%\node.zip"

set "PATH=%NODE_DIST_DIR%;%PATH%"

:start_app
echo.
echo Environment verified:
echo Node.exe path:
where node
node -v
npm -v
echo.

:: Run dependencies install
echo Installing dependencies...
call npm install

:: Run application
echo Starting Advanced Parking System in development mode...
call npm run dev
pause
