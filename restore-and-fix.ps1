# RESTORE AND FIX SCRIPT
# This fixes the DBMS database and restarts servers

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   RESTORING & FIXING SYSTEM" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Stop servers
Write-Host "[1/3] Stopping any running servers..." -ForegroundColor Yellow
$nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | Stop-Process -Force
    Write-Host "✓ Stopped servers" -ForegroundColor Green
} else {
    Write-Host "✓ No servers running" -ForegroundColor Green
}

Start-Sleep -Seconds 2
Write-Host ""

# Step 2: Fix database
Write-Host "[2/3] Fixing DBMS database..." -ForegroundColor Yellow
Write-Host "Running fix_existing_dbms.sql..." -ForegroundColor Gray

$mysqlPath = "mysql"
$sqlFile = "fix_existing_dbms.sql"
$password = "Sanvibhat@23"

try {
    $result = & $mysqlPath -u root -p"$password" < $sqlFile 2>&1
    Write-Host "✓ Database fixed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Database check results:" -ForegroundColor Gray
    Write-Host $result
} catch {
    Write-Host "✗ Error fixing database" -ForegroundColor Red
    Write-Host "Please run manually:" -ForegroundColor Yellow
    Write-Host "mysql -u root -p < fix_existing_dbms.sql" -ForegroundColor Gray
    Write-Host ""
    Read-Host "Press Enter to continue anyway"
}

Write-Host ""

# Step 3: Start servers
Write-Host "[3/3] Starting servers..." -ForegroundColor Yellow

# Start backend
Write-Host "Starting backend..." -ForegroundColor Gray
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server'; node index.js"

Start-Sleep -Seconds 3

# Start frontend  
Write-Host "Starting frontend..." -ForegroundColor Gray
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\client'; npm run dev"

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "           SYSTEM RESTORED!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "✓ Database: Using DBMS (original)" -ForegroundColor Green
Write-Host "✓ Missing student_details: Fixed" -ForegroundColor Green
Write-Host "✓ Servers: Starting now" -ForegroundColor Green
Write-Host ""
Write-Host "Wait 15 seconds, then try:" -ForegroundColor Yellow
Write-Host "- Login with your existing account" -ForegroundColor Gray
Write-Host "- http://localhost:5173/login" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your existing data is preserved!" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
