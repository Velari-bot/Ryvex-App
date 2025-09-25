@echo off
:: Ryvex Gaming Tweaks - Auto-Admin Launcher
:: This script automatically requests admin rights and launches the app

:: Check if running as admin
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running with administrator privileges...
    goto :launch
) else (
    echo Requesting administrator privileges...
    :: Re-launch with admin rights
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)

:launch
:: Change to the directory containing this script
cd /d "%~dp0"

:: Launch the application
echo Starting Ryvex Gaming Tweaks...
start "" "portable-dist\Ryvex Gaming Tweaks.exe"

:: Wait a moment then close this window
timeout /t 2 /nobreak >nul
exit
