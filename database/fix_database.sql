-- Fix Database Issues
USE placement_db;

-- Drop existing trigger
DROP TRIGGER IF EXISTS create_student_details;

-- Recreate trigger with NULL values for UNIQUE fields
DELIMITER //
CREATE TRIGGER create_student_details
AFTER INSERT ON users
FOR EACH ROW
BEGIN
  IF NEW.role = 'student' THEN
    INSERT INTO student_details (student_id, usn, department, cgpa, phone)
    VALUES (NEW.id, NULL, NULL, NULL, NULL);
  END IF;
END;
//
DELIMITER ;

-- Fix existing student_details entries with empty strings
UPDATE student_details SET usn = NULL WHERE usn = '';
UPDATE student_details SET department = NULL WHERE department = '';
UPDATE student_details SET phone = NULL WHERE phone = '';
UPDATE student_details SET cgpa = NULL WHERE cgpa = 0.0;

-- Show current triggers
SHOW TRIGGERS;

SELECT 'Database fixed successfully!' as Status;
