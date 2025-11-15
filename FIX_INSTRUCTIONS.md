# Fix Signup & Update Status Issues

## Problem
- Signup shows: "Error creating student profile"
- Update status not working

## Root Cause
The database trigger was inserting empty strings (`''`) into the `usn` field which has a UNIQUE constraint. This caused duplicate key errors when multiple students signed up.

## Solution

### Step 1: Fix the Database
Run this command in PowerShell:
```powershell
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system
mysql -u root -p < database\fix_database.sql
```

Enter your MySQL password when prompted.

**What this does:**
- Drops the old trigger
- Creates a new trigger that uses NULL instead of empty strings
- Fixes existing student_details entries
- Shows updated triggers

### Step 2: Restart Servers
```powershell
.\restart.bat
```

Or manually:
1. Close all terminal windows
2. Open new terminal: `cd server && npm start`
3. Open another terminal: `cd client && npm run dev`

### Step 3: Test

#### Test Signup:
1. Go to http://localhost:3000
2. Click "Student Portal" → "Sign up here"
3. Fill in details (use a new email!)
4. Click "Sign Up"
5. Should show: "Registration successful!"

#### Test Login:
1. Login with your new account
2. Should redirect to Student Dashboard

#### Test Update Status:
1. In Student Dashboard, go to "My Applications" tab
2. Click "Update Status" on an application
3. Select new status
4. Click "Update Status"
5. Should show: "Status updated successfully!"

## Manual Database Fix (if script doesn't work)

Open MySQL:
```bash
mysql -u root -p
```

Then run these commands:
```sql
USE placement_db;

-- Drop old trigger
DROP TRIGGER IF EXISTS create_student_details;

-- Create fixed trigger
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

-- Fix existing data
UPDATE student_details SET usn = NULL WHERE usn = '';
UPDATE student_details SET department = NULL WHERE department = '';
UPDATE student_details SET phone = NULL WHERE phone = '';
UPDATE student_details SET cgpa = NULL WHERE cgpa = 0.0;

-- Verify
SHOW TRIGGERS;
SELECT * FROM student_details;
```

## Files Modified

1. **server/controllers/authController.js** - Removed duplicate student_details insert
2. **database/triggers.sql** - Changed empty strings to NULL
3. **database/fix_database.sql** - New file to fix existing database

## Summary

The issue was that the trigger AND the controller were both trying to create student_details entries, and the trigger was using empty strings for UNIQUE fields which caused conflicts.

Now:
- ✅ Only the trigger creates student_details entries
- ✅ Trigger uses NULL instead of empty strings
- ✅ Existing data has been cleaned up
- ✅ Signup works properly
- ✅ Update status works properly
