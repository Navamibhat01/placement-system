# 🔧 Troubleshooting Status Update Issue

## Current Issue
Student cannot update application status - getting "Error updating profile" message.

## Diagnostic Steps

### Step 1: Check if Backend Server is Running
1. Open PowerShell terminal
2. Run:
   ```powershell
   cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server
   npm start
   ```
3. You should see: "Server running on http://localhost:5000"
4. Leave this terminal open

### Step 2: Check if Frontend is Running
1. Open a NEW PowerShell terminal
2. Run:
   ```powershell
   cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\client
   npm run dev
   ```
3. You should see: "Local: http://localhost:3000"
4. Leave this terminal open

### Step 3: Check Backend Console Logs
When you try to update status, check the backend terminal for logs:
- Look for: `=== Status Update Request ===`
- Check what error appears

### Step 4: Check Browser Console
1. Open browser (where the app is running)
2. Press `F12` to open Developer Tools
3. Go to "Console" tab
4. Try to update status
5. Look for error messages

## Common Issues & Solutions

### Issue 1: "Authentication required"
**Cause**: JWT token is missing or expired

**Solution**:
1. Logout and login again
2. Check if token is stored: Open Console (F12) and type:
   ```javascript
   localStorage.getItem('token')
   ```
   Should show a long string

### Issue 2: "Unauthorized to update this application"
**Cause**: Student ID mismatch

**Solution**:
1. Check user ID in localStorage:
   ```javascript
   localStorage.getItem('user')
   ```
2. Verify you're logged in as the correct student

### Issue 3: Backend not receiving request
**Cause**: Frontend not sending request properly

**Solution**:
1. Check Network tab in browser (F12 → Network)
2. Try updating status
3. Look for request to `/api/students/application-status`
4. Click on it and check:
   - Status Code (should be 200)
   - Request Headers (should have Authorization: Bearer ...)
   - Request Payload (should have application_id and status)

### Issue 4: Database connection error
**Cause**: MySQL not running or credentials wrong

**Solution**:
1. Check `.env` file in server folder
2. Verify MySQL credentials
3. Test MySQL connection:
   ```powershell
   mysql -u root -p
   ```

### Issue 5: CORS error
**Cause**: Backend not allowing frontend requests

**Solution**: Already fixed in code - backend has CORS enabled

## Quick Test Commands

### Test 1: Check if API is responding
Open PowerShell and run:
```powershell
curl http://localhost:5000/
```
Should return: `{"message":"Placement Management System API"}`

### Test 2: Test with a direct API call (after getting token)
1. Login to get your token
2. Replace YOUR_TOKEN and YOUR_APP_ID below:
```powershell
$token = "YOUR_TOKEN_HERE"
$body = @{
    application_id = 1
    status = "In Progress"
} | ConvertTo-Json

$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/students/application-status" -Method PUT -Headers $headers -Body $body
```

## Detailed Debugging Process

### Enable Full Logging
I've already added extensive logging. When you update status, you should see in backend console:

```
=== Status Update Request ===
Request body: { application_id: 1, status: 'Placed' }
User from token: { id: 2, email: 'student@example.com', role: 'student' }
Student ID: 2
Checking ownership for application: 1
Ownership check result: [ { id: 1 } ]
Updating status to: Placed
Update result: { affectedRows: 1, ... }
SUCCESS: Status updated successfully
```

If you see any ERROR messages, that tells us exactly what's wrong.

### Frontend Console Should Show
```
Updating status: {application_id: 1, status: "Placed"}
```

## Most Likely Issues Based on Screenshot

Looking at your screenshot showing "Error updating profile":

1. **Wrong error message**: The alert shows "Error updating profile" but you're updating application status
   - This suggests the error might be from profile update, not status update
   - Try these steps:
     a. Don't update your profile first
     b. Go directly to "My Applications" tab
     c. Click "Update Status"
     d. Change status and click Update

2. **Check which button you clicked**: 
   - "Edit Profile" button → Updates profile
   - "Update Status" button → Updates application status
   - Make sure you're clicking "Update Status" in the Applications tab

3. **Token expiration**: 
   - If you've been logged in for more than 24 hours, logout and login again

## Step-by-Step Correct Process

1. ✅ Login as student
2. ✅ Go to "My Applications" tab (not Profile tab)
3. ✅ Find an application in the table
4. ✅ Click "Update Status" button (blue button in Actions column)
5. ✅ Modal opens showing "Update Application Status"
6. ✅ Select new status from dropdown
7. ✅ Click green "Update Status" button in modal
8. ✅ Confirm in the dialog
9. ✅ Should show success message

## If Still Not Working

Run both servers and share the following from backend console:
1. The complete log when you click Update Status
2. Any ERROR messages

And from browser console (F12):
1. Any red error messages
2. Network tab → the request to `/api/students/application-status` → Response

This will help identify the exact issue.
