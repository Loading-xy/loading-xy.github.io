@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 24 is needed to rebuild the preview. See README.md.
  pause
  exit /b 1
)
chcp 65001 >nul
node build.mjs
if errorlevel 1 (
  pause
  exit /b 1
)
start "" "dist\index.html"
