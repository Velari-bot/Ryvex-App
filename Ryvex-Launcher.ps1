# Ryvex Gaming Tweaks - Auto-Admin Launcher
# This PowerShell script automatically requests admin rights and launches the app

# Check if running as administrator
if (-NOT ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Host "Requesting administrator privileges..." -ForegroundColor Yellow
    # Re-launch with admin rights
    Start-Process PowerShell -Verb RunAs -ArgumentList "-File `"$PSCommandPath`""
    exit
}

Write-Host "Running with administrator privileges..." -ForegroundColor Green
Write-Host "Starting Ryvex Gaming Tweaks..." -ForegroundColor Cyan

# Change to script directory
Set-Location $PSScriptRoot

# Launch the application
if (Test-Path "portable-dist\Ryvex Gaming Tweaks.exe") {
    Start-Process "portable-dist\Ryvex Gaming Tweaks.exe"
    Write-Host "Application launched successfully!" -ForegroundColor Green
} else {
    Write-Host "Error: Application not found!" -ForegroundColor Red
    Write-Host "Make sure the portable-dist folder is in the same directory as this script." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
}
