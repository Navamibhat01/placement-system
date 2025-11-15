# =====================================================
# AUTOMATIC DATABASE SETUP FOR PLACEMENT SYSTEM
# =====================================================
# This script will automatically import the database to your MySQL DBMS database

Write-Host "🚀 Setting up Placement Management System Database..." -ForegroundColor Cyan
Write-Host ""

# Get MySQL password
Write-Host "📝 Please enter your MySQL root password:" -ForegroundColor Yellow
$password = Read-Host -AsSecureString
$plainPassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($password))

Write-Host ""
Write-Host "⏳ Importing database schema and data..." -ForegroundColor Yellow

# Path to SQL file
$sqlFile = "C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\database\setup_for_DBMS.sql"

# Import SQL file using mysql command
try {
    & mysql -u root -p"$plainPassword" < $sqlFile
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Database setup successful!" -ForegroundColor Green
        Write-Host ""
        Write-Host "📊 Database Details:" -ForegroundColor Cyan
        Write-Host "  - Database Name: DBMS" -ForegroundColor White
        Write-Host "  - Tables Created: 5 (users, student_details, companies, applications, placement_rounds)" -ForegroundColor White
        Write-Host "  - Triggers Created: 3" -ForegroundColor White
        Write-Host "  - Sample Admin: admin@placement.com / admin123" -ForegroundColor White
        Write-Host "  - Sample Companies: 5 (Google, Microsoft, Amazon, TCS, Infosys)" -ForegroundColor White
        Write-Host ""
        
        # Update .env file with password
        Write-Host "🔧 Updating backend configuration..." -ForegroundColor Yellow
        $envContent = @"
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=$plainPassword
DB_NAME=DBMS
JWT_SECRET=supersecretkey123456
PORT=5000
"@
        $envContent | Out-File -FilePath "C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server\.env" -Encoding UTF8 -Force
        
        Write-Host "✅ Backend configuration updated!" -ForegroundColor Green
        Write-Host ""
        Write-Host "🎉 All done! Your project is now connected to MySQL DBMS database." -ForegroundColor Green
        Write-Host ""
        Write-Host "📋 Next Steps:" -ForegroundColor Cyan
        Write-Host "  1. Start Backend:  cd server && npm install && npm start" -ForegroundColor White
        Write-Host "  2. Start Frontend: cd client && npm install && npm run dev" -ForegroundColor White
        Write-Host "  3. Open Browser:   http://localhost:3000" -ForegroundColor White
        Write-Host ""
    } else {
        Write-Host "❌ Database import failed!" -ForegroundColor Red
        Write-Host "Please check your MySQL password and try again." -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "⚠️ Possible issues:" -ForegroundColor Yellow
    Write-Host "  - MySQL is not in your PATH environment variable" -ForegroundColor White
    Write-Host "  - MySQL service is not running" -ForegroundColor White
    Write-Host "  - Incorrect password" -ForegroundColor White
    Write-Host ""
    Write-Host "💡 Alternative: Import manually in MySQL Workbench" -ForegroundColor Cyan
    Write-Host "   File → Open SQL Script → Select: database\setup_for_DBMS.sql" -ForegroundColor White
}
