Write-Host "================================" -ForegroundColor Cyan
Write-Host "Database Fix Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = "C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\database\fix_database.sql"

Write-Host "This will fix the signup and update issues by:" -ForegroundColor Yellow
Write-Host "  1. Recreating the student_details trigger" -ForegroundColor White
Write-Host "  2. Fixing existing data with empty strings" -ForegroundColor White
Write-Host ""

$password = Read-Host "Enter your MySQL root password" -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
$plainPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

Write-Host ""
Write-Host "Running fix..." -ForegroundColor Yellow

try {
    $process = Start-Process -FilePath "mysql" -ArgumentList "-u", "root", "-p$plainPassword", "<", $scriptPath -NoNewWindow -Wait -PassThru
    
    if ($process.ExitCode -eq 0) {
        Write-Host ""
        Write-Host "================================" -ForegroundColor Green
        Write-Host "Database fixed successfully!" -ForegroundColor Green
        Write-Host "================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "Now you can:" -ForegroundColor Yellow
        Write-Host "  1. Restart the servers (run restart.bat)" -ForegroundColor White
        Write-Host "  2. Try signing up again" -ForegroundColor White
        Write-Host "  3. Test the update status feature" -ForegroundColor White
    } else {
        Write-Host "Error running fix. Please run manually:" -ForegroundColor Red
        Write-Host "mysql -u root -p < $scriptPath" -ForegroundColor Yellow
    }
} catch {
    Write-Host ""
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please run the fix manually:" -ForegroundColor Yellow
    Write-Host "mysql -u root -p < C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\database\fix_database.sql" -ForegroundColor White
}

Write-Host ""
Read-Host "Press Enter to exit"
