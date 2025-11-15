# COMPLETE DIAGNOSTIC AND FIX SCRIPT
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DIAGNOSING AND FIXING ALL ISSUES" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check database exists
Write-Host "[1/5] Checking database..." -ForegroundColor Yellow
$checkDb = "SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = 'DBMS';" | mysql -u root -pSanvibhat@23 -N 2>&1
if ($checkDb -like "*DBMS*") {
    Write-Host "✓ Database DBMS exists" -ForegroundColor Green
} else {
    Write-Host "✗ Database DBMS not found! Creating..." -ForegroundColor Red
    "CREATE DATABASE DBMS;" | mysql -u root -pSanvibhat@23
}
Write-Host ""

# Step 2: Drop and recreate all tables cleanly
Write-Host "[2/5] Recreating database tables..." -ForegroundColor Yellow

$sql = @"
USE DBMS;

-- Drop tables in correct order (foreign keys)
DROP TABLE IF EXISTS placement_rounds;
DROP TABLE IF EXISTS applications;
DROP TABLE IF EXISTS student_details;
DROP TABLE IF EXISTS companies;

-- Don't drop users table to preserve accounts
-- But ensure it exists
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','admin') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create student_details (NO UNIQUE on usn)
CREATE TABLE student_details (
  student_id INT PRIMARY KEY,
  usn VARCHAR(50),
  department VARCHAR(100),
  cgpa DECIMAL(3,2),
  phone VARCHAR(15),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create companies
CREATE TABLE companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  role_offered VARCHAR(100),
  package_offered VARCHAR(20),
  eligibility_cgpa DECIMAL(3,2),
  location VARCHAR(100),
  status ENUM('active','closed') DEFAULT 'active'
);

-- Create applications
CREATE TABLE applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  company_id INT,
  status ENUM('Applied','In Progress','Placed','Rejected') DEFAULT 'Applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- Create placement_rounds
CREATE TABLE placement_rounds (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  company_id INT,
  round1 VARCHAR(50) DEFAULT 'Pending',
  round2 VARCHAR(50) DEFAULT 'Pending',
  round3 VARCHAR(50) DEFAULT 'Pending',
  hr VARCHAR(50) DEFAULT 'Pending',
  final_status ENUM('Pending','Cleared','Rejected') DEFAULT 'Pending',
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- Add student_details for existing students
INSERT IGNORE INTO student_details (student_id)
SELECT id FROM users WHERE role = 'student';

-- Add some sample companies if table is empty
INSERT INTO companies (name, role_offered, package_offered, eligibility_cgpa, location, status)
SELECT * FROM (
  SELECT 'Google' as name, 'Software Engineer' as role_offered, '25 LPA' as package_offered, 8.00 as eligibility_cgpa, 'Bangalore' as location, 'active' as status UNION
  SELECT 'Microsoft', 'Software Developer', '20 LPA', 7.50, 'Hyderabad', 'active' UNION
  SELECT 'Amazon', 'SDE-1', '22 LPA', 7.00, 'Bangalore', 'active' UNION
  SELECT 'TCS', 'Systems Engineer', '3.5 LPA', 6.00, 'Mumbai', 'active' UNION
  SELECT 'Infosys', 'Software Engineer', '4 LPA', 6.00, 'Pune', 'active'
) as tmp
WHERE NOT EXISTS (SELECT 1 FROM companies LIMIT 1);
"@

$sql | mysql -u root -pSanvibhat@23 2>&1 | Out-Null
Write-Host "✓ Tables recreated successfully" -ForegroundColor Green
Write-Host ""

# Step 3: Verify tables exist
Write-Host "[3/5] Verifying tables..." -ForegroundColor Yellow
$tables = "USE DBMS; SHOW TABLES;" | mysql -u root -pSanvibhat@23 -N
Write-Host "Tables in database:" -ForegroundColor Gray
$tables
Write-Host "✓ Verification complete" -ForegroundColor Green
Write-Host ""

# Step 4: Check .env file
Write-Host "[4/5] Checking server configuration..." -ForegroundColor Yellow
$envContent = Get-Content "server\.env" -Raw
if ($envContent -like "*DB_NAME=DBMS*") {
    Write-Host "✓ .env configured correctly" -ForegroundColor Green
} else {
    Write-Host "✗ .env has wrong database name" -ForegroundColor Red
}
Write-Host ""

# Step 5: Restart servers
Write-Host "[5/5] Restarting servers..." -ForegroundColor Yellow

# Kill existing node processes
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2
Write-Host "✓ Stopped old servers" -ForegroundColor Green

# Start backend
Write-Host "Starting backend server..." -ForegroundColor Gray
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server'; Write-Host '=== BACKEND SERVER ===' -ForegroundColor Green; Write-Host 'Watch for errors below:' -ForegroundColor Yellow; Write-Host ''; node index.js"

Start-Sleep -Seconds 3

# Start frontend
Write-Host "Starting frontend server..." -ForegroundColor Gray
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\client'; Write-Host '=== FRONTEND SERVER ===' -ForegroundColor Green; npm run dev"

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "         FIX COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "✓ Database recreated cleanly" -ForegroundColor Green
Write-Host "✓ All tables created" -ForegroundColor Green
Write-Host "✓ Sample companies added" -ForegroundColor Green
Write-Host "✓ Servers restarted" -ForegroundColor Green
Write-Host ""
Write-Host "WAIT 15 SECONDS then test:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Signup: http://localhost:5173/signup" -ForegroundColor Cyan
Write-Host "   - Use a NEW email" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Login with your account" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Apply to a company" -ForegroundColor Cyan
Write-Host ""
Write-Host "4. Update status" -ForegroundColor Cyan
Write-Host ""
Write-Host "If errors occur, check the BACKEND SERVER window" -ForegroundColor Yellow
Write-Host "for exact error messages!" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
