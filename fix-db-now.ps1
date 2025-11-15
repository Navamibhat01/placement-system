# DEFINITIVE DATABASE FIX
Write-Host "Fixing database..." -ForegroundColor Cyan

$commands = @"
USE DBMS;
DROP TABLE IF EXISTS placement_rounds;
DROP TABLE IF EXISTS applications;
DROP TABLE IF EXISTS student_details;
DROP TABLE IF EXISTS companies;
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','admin') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE student_details (
  student_id INT PRIMARY KEY,
  usn VARCHAR(50),
  department VARCHAR(100),
  cgpa DECIMAL(3,2),
  phone VARCHAR(15),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  role_offered VARCHAR(100),
  package_offered VARCHAR(20),
  eligibility_cgpa DECIMAL(3,2),
  location VARCHAR(100),
  status ENUM('active','closed') DEFAULT 'active'
);
CREATE TABLE applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  company_id INT,
  status ENUM('Applied','In Progress','Placed','Rejected') DEFAULT 'Applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);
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
INSERT INTO student_details (student_id)
SELECT u.id FROM users u WHERE u.role = 'student' 
AND NOT EXISTS (SELECT 1 FROM student_details sd WHERE sd.student_id = u.id);
"@

$commands | mysql -u root -pSanvibhat@23 2>&1

Write-Host "Database fixed!" -ForegroundColor Green
Write-Host "Now restart servers with: .\start-servers.ps1" -ForegroundColor Yellow
