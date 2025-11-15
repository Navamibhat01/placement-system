-- Database Triggers for Placement Management System
USE placement_db;

-- Trigger 1: Auto-insert student details after signup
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

-- Trigger 2: Auto-update placement status when HR round cleared
DELIMITER //
CREATE TRIGGER update_placement_status
AFTER UPDATE ON placement_rounds
FOR EACH ROW
BEGIN
  IF NEW.hr = 'Cleared' AND OLD.hr != 'Cleared' THEN
    UPDATE applications
    SET status = 'Placed'
    WHERE student_id = NEW.student_id AND company_id = NEW.company_id;
  END IF;
END;
//
DELIMITER ;

-- Trigger 3: Auto-create placement rounds entry when application is created
DELIMITER //
CREATE TRIGGER create_placement_round
AFTER INSERT ON applications
FOR EACH ROW
BEGIN
  INSERT INTO placement_rounds (student_id, company_id, round1, round2, round3, hr, final_status)
  VALUES (NEW.student_id, NEW.company_id, 'Pending', 'Pending', 'Pending', 'Pending', 'Pending');
END;
//
DELIMITER ;
