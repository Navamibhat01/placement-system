Write-Host "Starting Placement System Servers..." -ForegroundColor Green
Write-Host ""

$projectPath = "C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system"

Write-Host "Starting Backend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectPath\server'; Write-Host 'BACKEND SERVER - Port 5000' -ForegroundColor Green; npm start"

Start-Sleep -Seconds 3

Write-Host "Starting Frontend Server..." -ForegroundColor Cyan  
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectPath\client'; Write-Host 'FRONTEND SERVER - Port 3000' -ForegroundColor Blue; npm run dev"

Write-Host ""
Write-Host "Servers are starting in new windows!" -ForegroundColor Green
Write-Host "Open browser: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Watch the BACKEND window for status update logs" -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to close this window"
