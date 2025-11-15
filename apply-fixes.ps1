# Apply All Fixes Script
# This script will set up the database and restart servers

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   PLACEMENT SYSTEM - APPLY FIXES" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Setup Database
Write-Host "[1/3] Setting up database..." -ForegroundColor Yellow
Write-Host "Running fix_database.sql..." -ForegroundColor Gray

$mysqlPath = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
$sqlFile = "C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\fix_database.sql"
$password = "Sanvibhat@23"

if (Test-Path $mysqlPath) {
    try {
        & $mysqlPath -u root -p"$password" < $sqlFile 2>&1 | Out-Null
        Write-Host "✓ Database setup complete!" -ForegroundColor Green
    } catch {
        Write-Host "✗ Database setup failed. Please run manually:" -ForegroundColor Red
        Write-Host "  mysql -u root -p < fix_database.sql" -ForegroundColor Gray
        Write-Host ""
        Write-Host "Error: $_" -ForegroundColor Red
    }
} else {
    Write-Host "✗ MySQL not found at default location" -ForegroundColor Red
    Write-Host "  Please run manually: mysql -u root -p < fix_database.sql" -ForegroundColor Gray
}

Write-Host ""

# Step 2: Kill existing node processes
Write-Host "[2/3] Stopping any running servers..." -ForegroundColor Yellow
$nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | Stop-Process -Force
    Write-Host "✓ Stopped existing servers" -ForegroundColor Green
} else {
    Write-Host "✓ No servers running" -ForegroundColor Green
}

Start-Sleep -Seconds 2
Write-Host ""

# Step 3: Start servers
Write-Host "[3/3] Starting servers..." -ForegroundColor Yellow
Write-Host "Starting backend server..." -ForegroundColor Gray

Set-Location "C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system"

# Start backend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd server; node index.js"

Start-Sleep -Seconds 3

# Start frontend in new window
Write-Host "Starting frontend server..." -ForegroundColor Gray
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd client; npm run dev"

Start-Sleep -Seconds 5

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "           SETUP COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Servers are starting..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Wait 10 seconds, then test:" -ForegroundColor Yellow
Write-Host "1. Signup: http://localhost:5173/signup" -ForegroundColor Gray
Write-Host "2. Login and test features" -ForegroundColor Gray
Write-Host ""
Write-Host "Check server console windows for detailed logs!" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
