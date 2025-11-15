Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Placement System - Quick Start" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Kill existing node processes
Write-Host "Stopping old servers..." -ForegroundColor Yellow
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

Write-Host "Starting Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server'; Write-Host '=== BACKEND - PORT 5000 ===' -ForegroundColor Green; npm start"

Start-Sleep -Seconds 4

Write-Host "Starting Frontend Server..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\client'; Write-Host '=== FRONTEND - PORT 3000 ===' -ForegroundColor Blue; npm run dev"

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "  Servers Starting!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Open browser: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Two new windows will open:" -ForegroundColor White
Write-Host "  - Backend (green window)" -ForegroundColor White
Write-Host "  - Frontend (blue window)" -ForegroundColor White
Write-Host ""
Read-Host "Press Enter to close this window"
