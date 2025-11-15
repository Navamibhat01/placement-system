USE DBMS;

-- Check all users
SELECT 'All Users:' as info;
SELECT id, name, email, role FROM users;

-- Check students
SELECT 'Students:' as info;
SELECT * FROM users WHERE role = 'student';

-- Check student_details
SELECT 'Student Details:' as info;
SELECT * FROM student_details;

-- Check which students don't have details
SELECT 'Students WITHOUT details:' as info;
SELECT u.id, u.name, u.email 
FROM users u 
LEFT JOIN student_details sd ON u.id = sd.student_id 
WHERE u.role = 'student' AND sd.student_id IS NULL;

-- Fix: Create missing student_details
INSERT INTO student_details (student_id, usn, department, cgpa, phone)
SELECT u.id, '', '', 0.00, ''
FROM users u 
LEFT JOIN student_details sd ON u.id = sd.student_id 
WHERE u.role = 'student' AND sd.student_id IS NULL;

-- Check applications
SELECT 'Applications:' as info;
SELECT * FROM applications;

SELECT '✅ Data check complete!' as status;
