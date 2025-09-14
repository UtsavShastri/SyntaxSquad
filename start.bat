@echo off
setlocal enableextensions

REM Change to repo root (this file lives at root)
set SCRIPT_DIR=%~dp0
pushd "%SCRIPT_DIR%" >NUL 2>&1

REM Run PowerShell launcher (no admin required)
powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT_DIR%scripts\start.ps1" %*

popd >NUL 2>&1
endlocal
