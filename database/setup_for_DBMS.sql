-- =====================================================
-- PLACEMENT MANAGEMENT SYSTEM - SETUP FOR DBMS DATABASE
-- =====================================================
-- This script will set up tables in your existing DBMS database

USE DBMS;

-- Drop tables if they exist (for clean reinstall)
DROP TABLE IF EXISTS placement_rounds;
DROP TABLE IF EXISTS applications;
DROP TABLE IF EXISTS student_details;
DROP TABLE IF EXISTS companies;
DROP TABLE IF EXISTS users;

-- =====================================================
-- TABLE CREATION
-- =====================================================

-- Users table (stores both students and admins)
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','admin') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Student details table
CREATE TABLE student_details (
  student_id INT PRIMARY KEY,
  usn VARCHAR(50) UNIQUE,
  department VARCHAR(100),
  cgpa DECIMAL(3,2),
  phone VARCHAR(15),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Companies table
CREATE TABLE companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  role_offered VARCHAR(100),
  package_offered VARCHAR(20),
  eligibility_cgpa DECIMAL(3,2),
  location VARCHAR(100),
  status ENUM('active','closed') DEFAULT 'active'
);

-- Applications table
CREATE TABLE applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  company_id INT,
  status ENUM('Applied','In Progress','Placed','Rejected') DEFAULT 'Applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- Placement rounds table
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

-- =====================================================
-- SAMPLE DATA
-- =====================================================

-- Insert Sample Admin User (password: admin123)
INSERT INTO users (name, email, password, role) VALUES 
('Admin', 'admin@placement.com', '$2b$10$LYz7N1X8wZJ4HdZQ5k9eQeXJqT8m1EGxZVvXq9Y0Kz8q2Zw3Zv2X2', 'admin');

-- Insert Sample Companies
INSERT INTO companies (name, role_offered, package_offered, eligibility_cgpa, location, status) VALUES
('Google', 'Software Engineer', '25 LPA', 8.00, 'Bangalore', 'active'),
('Microsoft', 'Software Developer', '20 LPA', 7.50, 'Hyderabad', 'active'),
('Amazon', 'SDE-1', '22 LPA', 7.00, 'Bangalore', 'active'),
('TCS', 'Systems Engineer', '3.5 LPA', 6.00, 'Mumbai', 'active'),
('Infosys', 'Software Engineer', '4 LPA', 6.00, 'Pune', 'active');

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Drop triggers if they exist
DROP TRIGGER IF EXISTS create_student_details;
DROP TRIGGER IF EXISTS update_placement_status;
DROP TRIGGER IF EXISTS create_placement_round;

-- Trigger 1: Auto-insert student details after signup
DELIMITER $$
CREATE TRIGGER create_student_details
AFTER INSERT ON users
FOR EACH ROW
BEGIN
  IF NEW.role = 'student' THEN
    INSERT INTO student_details (student_id, usn, department, cgpa, phone)
    VALUES (NEW.id, '', '', 0.0, '');
  END IF;
END$$
DELIMITER ;

-- Trigger 2: Auto-update placement status when HR round cleared
DELIMITER $$
CREATE TRIGGER update_placement_status
AFTER UPDATE ON placement_rounds
FOR EACH ROW
BEGIN
  IF NEW.hr = 'Cleared' AND OLD.hr != 'Cleared' THEN
    UPDATE applications
    SET status = 'Placed'
    WHERE student_id = NEW.student_id AND company_id = NEW.company_id;
  END IF;
END$$
DELIMITER ;

-- Trigger 3: Auto-create placement rounds entry when application is created
DELIMITER $$
CREATE TRIGGER create_placement_round
AFTER INSERT ON applications
FOR EACH ROW
BEGIN
  INSERT INTO placement_rounds (student_id, company_id, round1, round2, round3, hr, final_status)
  VALUES (NEW.student_id, NEW.company_id, 'Pending', 'Pending', 'Pending', 'Pending', 'Pending');
END$$
DELIMITER ;

-- =====================================================
-- VERIFICATION
-- =====================================================

SELECT '✅ Tables created in DBMS database!' AS status;
SHOW TABLES;

SELECT '✅ Triggers created!' AS status;
SHOW TRIGGERS;

SELECT '✅ Sample data loaded!' AS status;
SELECT * FROM users;
SELECT * FROM companies;

SELECT '🎉 Setup complete! Database DBMS is ready to use.' AS final_message;
