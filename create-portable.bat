@echo off
echo Creating portable version of Ryvex Gaming Tweaks...
echo.

REM Kill any running instances
taskkill /f /im "Ryvex Gaming Tweaks.exe" 2>nul

REM Wait a moment for processes to close
timeout /t 2 /nobreak >nul

REM Clean dist directory
if exist "dist-new" (
    echo Cleaning existing dist directory...
    rmdir /s /q "dist-new"
)

REM Build portable version
echo Building portable version...
npm run build && electron-builder --win portable --config.win.target=portable

echo.
echo Build complete! Check the dist-new directory for your portable executable.
pause
