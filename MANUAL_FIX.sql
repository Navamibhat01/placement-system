-- MANUAL FIX FOR DBMS DATABASE
-- Copy and paste these commands one by one in MySQL Workbench

-- 1. Select the DBMS database
USE DBMS;

-- 2. Check current database
SELECT DATABASE();

-- 3. Check existing tables
SHOW TABLES;

-- 4. Create users table if not exists
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','admin') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Create student_details table if not exists
CREATE TABLE IF NOT EXISTS student_details (
  student_id INT PRIMARY KEY,
  usn VARCHAR(50) UNIQUE,
  department VARCHAR(100),
  cgpa DECIMAL(3,2),
  phone VARCHAR(15),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 6. Create companies table if not exists
CREATE TABLE IF NOT EXISTS companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  role_offered VARCHAR(100),
  package_offered VARCHAR(20),
  eligibility_cgpa DECIMAL(3,2),
  location VARCHAR(100),
  status ENUM('active','closed') DEFAULT 'active'
);

-- 7. Create applications table if not exists
CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  company_id INT,
  status ENUM('Applied','In Progress','Placed','Rejected') DEFAULT 'Applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- 8. Create placement_rounds table if not exists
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

-- 9. Fix missing student_details for existing students
INSERT INTO student_details (student_id)
SELECT u.id 
FROM users u 
WHERE u.role = 'student' 
AND NOT EXISTS (
  SELECT 1 FROM student_details sd WHERE sd.student_id = u.id
);

-- 10. Verify everything
SELECT 'Database fixed!' AS status;

-- 11. Check users
SELECT COUNT(*) as total_users FROM users;

-- 12. Check student_details
SELECT COUNT(*) as total_student_details FROM student_details;

-- 13. Check for students without details (should be 0)
SELECT COUNT(*) as students_missing_details
FROM users u
LEFT JOIN student_details sd ON u.id = sd.student_id
WHERE u.role = 'student' AND sd.student_id IS NULL;

-- 14. If students_missing_details = 0, you're good to go!
SELECT 'All tables created and students have details!' AS result;
