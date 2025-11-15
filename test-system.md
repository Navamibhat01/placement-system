# System Test & Fix Guide

## Quick Diagnosis

### Step 1: Check if servers are running

**Backend (Port 5000):**
```powershell
Test-NetConnection -ComputerName localhost -Port 5000
```
Should show: `TcpTestSucceeded : True`

**Frontend (Port 3000):**
```powershell
Test-NetConnection -ComputerName localhost -Port 3000
```
Should show: `TcpTestSucceeded : True`

### Step 2: Test Backend API Directly

```powershell
# Test if backend is responding
curl http://localhost:5000/
```
Should return: `{"message":"Placement Management System API"}`

### Step 3: Test Signup API

```powershell
$body = @{
    name = "Test Student"
    email = "test@student.com"
    password = "test123"
    role = "student"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/signup" -Method POST -Body $body -ContentType "application/json"
```

### Step 4: Test Login API

```powershell
$body = @{
    email = "admin@placement.com"
    password = "admin123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/login" -Method POST -Body $body -ContentType "application/json"
```

## Common Issues & Fixes

### Issue 1: "Cannot POST /signup" or "Cannot POST /login"

**Cause**: Backend not running or routes not set up correctly

**Fix**:
1. Make sure backend is running on port 5000
2. Check server terminal for errors

### Issue 2: Database connection error

**Cause**: MySQL not running or wrong credentials

**Fix**:
1. Check MySQL is running:
   ```powershell
   Get-Service MySQL*
   ```

2. Test MySQL connection:
   ```powershell
   mysql -u root -p
   ```

3. Check `.env` file in server folder has correct credentials

### Issue 3: "Email already registered"

**Cause**: Trying to signup with an existing email

**Fix**:
Use a different email address

### Issue 4: Frontend shows blank page

**Cause**: Frontend build error

**Fix**:
1. Check frontend terminal for errors
2. Try refreshing browser
3. Clear browser cache (Ctrl+Shift+Delete)

### Issue 5: CORS error in browser console

**Cause**: Backend CORS not configured (should be fixed)

**Fix**: Already fixed in backend - CORS is enabled

## Manual Testing Steps

### Test Signup:
1. Open http://localhost:3000
2. Click "Student Portal"
3. Click "Sign up here"
4. Fill in:
   - Name: Your Name
   - Email: yourname@test.com
   - Password: test123
   - Confirm Password: test123
5. Click "Sign Up"
6. Should show: "Registration successful! Please login."

### Test Login:
1. On login page, enter:
   - Email: yourname@test.com
   - Password: test123
2. Click "Login"
3. Should redirect to Student Dashboard

### Test Admin Login:
1. Go to http://localhost:3000/login?role=admin
2. Enter:
   - Email: admin@placement.com
   - Password: admin123
3. Click "Login"
4. Should redirect to Admin Dashboard

## Check Database

```sql
-- Check if triggers exist
USE placement_db;
SHOW TRIGGERS;

-- Check users table
SELECT * FROM users;

-- Check student_details table
SELECT * FROM student_details;

-- Check if student_details are created for students
SELECT u.id, u.name, u.email, u.role, sd.student_id 
FROM users u 
LEFT JOIN student_details sd ON u.id = sd.student_id 
WHERE u.role = 'student';
```

## Reset Database (if needed)

If things are really broken, reset the database:

```powershell
mysql -u root -p
```

Then run:
```sql
DROP DATABASE IF EXISTS placement_db;
SOURCE C:/Users/Administrator/OneDrive/Desktop/DBMS/placement-system/database/schema.sql;
SOURCE C:/Users/Administrator/OneDrive/Desktop/DBMS/placement-system/database/triggers.sql;
```

## Environment Check

Make sure these files exist:

1. `server/.env` with:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=placement_db
   JWT_SECRET=supersecretkey123456
   PORT=5000
   ```

2. `client/.env` (or `client/.env.local`) with:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

## Start Fresh

If everything is broken, start fresh:

1. **Stop all servers** (close PowerShell windows)

2. **Start backend**:
   ```powershell
   cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server
   npm start
   ```
   Wait until you see: "Server running on http://localhost:5000"

3. **In NEW terminal, start frontend**:
   ```powershell
   cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\client
   npm run dev
   ```
   Wait until you see: "Local: http://localhost:3000"

4. **Open browser**: http://localhost:3000

5. **Test signup/login**

## If Still Not Working

Share this information:
1. Backend terminal output (any errors?)
2. Frontend terminal output (any errors?)
3. Browser console (F12) - any red errors?
4. Network tab (F12 → Network) - check the /signup or /login request
   - Status code?
   - Response?
