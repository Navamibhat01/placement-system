-- Fix existing DBMS database
-- This will ensure all tables exist with correct structure

-- Select the DBMS database
USE DBMS;

-- Verify we're in the right database
SELECT DATABASE() as current_database;

-- Create tables if they don't exist (won't affect existing data)

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','admin') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_details (
  student_id INT PRIMARY KEY,
  usn VARCHAR(50) UNIQUE,
  department VARCHAR(100),
  cgpa DECIMAL(3,2),
  phone VARCHAR(15),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  role_offered VARCHAR(100),
  package_offered VARCHAR(20),
  eligibility_cgpa DECIMAL(3,2),
  location VARCHAR(100),
  status ENUM('active','closed') DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  company_id INT,
  status ENUM('Applied','In Progress','Placed','Rejected') DEFAULT 'Applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS placement_rounds (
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

-- Fix missing student_details entries for existing students
INSERT INTO student_details (student_id)
SELECT u.id 
FROM users u 
WHERE u.role = 'student' 
AND NOT EXISTS (
  SELECT 1 FROM student_details sd WHERE sd.student_id = u.id
);

-- Verify the fix
SELECT 'Database fixed successfully' AS status;
SELECT 'Checking users...' AS step;
SELECT COUNT(*) as total_users FROM users;

SELECT 'Checking student_details...' AS step;
SELECT COUNT(*) as total_student_details FROM student_details;

SELECT 'Checking students without details...' AS step;
SELECT COUNT(*) as students_without_details
FROM users u
LEFT JOIN student_details sd ON u.id = sd.student_id
WHERE u.role = 'student' AND sd.student_id IS NULL;

SELECT 'If students_without_details = 0, everything is fixed!' AS result;
