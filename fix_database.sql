-- Fix Database Schema
-- This script will create/update the database with correct structure

-- Create database if using placement_db
CREATE DATABASE IF NOT EXISTS placement_db;
USE placement_db;

-- Or use DBMS database if that's what you prefer
-- CREATE DATABASE IF NOT EXISTS DBMS;
-- USE DBMS;

-- Users table (stores both students and admins)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','admin') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Student details table
CREATE TABLE IF NOT EXISTS student_details (
  student_id INT PRIMARY KEY,
  usn VARCHAR(50) UNIQUE,
  department VARCHAR(100),
  cgpa DECIMAL(3,2),
  phone VARCHAR(15),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Companies table
CREATE TABLE IF NOT EXISTS companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  role_offered VARCHAR(100),
  package_offered VARCHAR(20),
  eligibility_cgpa DECIMAL(3,2),
  location VARCHAR(100),
  status ENUM('active','closed') DEFAULT 'active'
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  company_id INT,
  status ENUM('Applied','In Progress','Placed','Rejected') DEFAULT 'Applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

-- Placement rounds table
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

-- Check if admin exists, if not create one
INSERT INTO users (name, email, password, role) 
SELECT 'Admin', 'admin@placement.com', '$2b$10$LYz7N1X8wZJ4HdZQ5k9eQeXJqT8m1EGxZVvXq9Y0Kz8q2Zw3Zv2X2', 'admin'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@placement.com');

-- Check data
SELECT 'Tables created successfully' AS status;
SHOW TABLES;
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as company_count FROM companies;
