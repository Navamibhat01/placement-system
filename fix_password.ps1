# Fix MySQL Password Configuration

Write-Host "🔧 MySQL Password Configuration" -ForegroundColor Cyan
Write-Host ""
Write-Host "Enter your MySQL root password:" -ForegroundColor Yellow
$password = Read-Host -AsSecureString
$plainPassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($password))

Write-Host ""
Write-Host "📝 Updating .env file..." -ForegroundColor Yellow

$envContent = @"
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=$plainPassword
DB_NAME=DBMS
JWT_SECRET=supersecretkey123456
PORT=5000
"@

$envPath = "C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server\.env"
$envContent | Out-File -FilePath $envPath -Encoding UTF8 -Force

Write-Host "✅ Password updated!" -ForegroundColor Green
Write-Host ""
Write-Host "🔄 Now restart your backend server:" -ForegroundColor Cyan
Write-Host "   1. Stop the current server (Ctrl+C in backend terminal)" -ForegroundColor White
Write-Host "   2. Run: npm start" -ForegroundColor White
Write-Host ""
