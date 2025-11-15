-- Fix Student Profiles
USE DBMS;

-- Check which students don't have profiles
SELECT u.id, u.name, u.email 
FROM users u 
LEFT JOIN student_details sd ON u.id = sd.student_id 
WHERE u.role = 'student' AND sd.student_id IS NULL;

-- Create missing student_details entries
INSERT INTO student_details (student_id, usn, department, cgpa, phone)
SELECT u.id, '', '', 0.00, ''
FROM users u 
LEFT JOIN student_details sd ON u.id = sd.student_id 
WHERE u.role = 'student' AND sd.student_id IS NULL;

-- Verify all students now have profiles
SELECT COUNT(*) as students_with_profiles
FROM users u 
JOIN student_details sd ON u.id = sd.student_id 
WHERE u.role = 'student';

SELECT '✅ All student profiles fixed!' as status;
