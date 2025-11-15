# Quick Test Guide - Status Update Fix

## Prerequisites
Make sure your database is set up and servers are ready to run.

## Step-by-Step Testing

### 1️⃣ Start the Servers

```powershell
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system
.\start-servers.ps1
```

**Expected Output:**
- Backend server running on http://localhost:5000
- Frontend server running on http://localhost:5173

---

### 2️⃣ Test Student Dashboard

1. **Open Browser:** Navigate to http://localhost:5173

2. **Login as Student:**
   - Email: (any student account you've created)
   - Password: (your student password)

3. **Apply to a Company:**
   - Click on "📋 All Companies" tab
   - Click "Apply Now" on any company
   - ✅ Should see success message

4. **Update Application Status:**
   - Click on "📊 My Applications" tab
   - Find your application
   - Click "Update Status" button
   - Select "In Progress (Shortlisted)" from dropdown
   - Click "Update Status"
   - ✅ Should see "Status updated successfully!" message

5. **Verify Status Changed:**
   - Click the "🔄 Refresh" button at the top
   - ✅ Status should now show "In Progress" with yellow badge

---

### 3️⃣ Test Admin Dashboard (Real-Time Sync)

1. **Open New Browser Window** (or Incognito/Private Mode)
   - Navigate to http://localhost:5173

2. **Login as Admin:**
   - Email: `admin@placement.com`
   - Password: `admin123` (or your admin password)

3. **View All Applications:**
   - Click on "📝 All Applications" tab
   - Look for the student application you just updated
   - ✅ Should see "In Progress" status with yellow badge

4. **Test Auto-Refresh:**
   - Keep this admin window open
   - Switch back to student window
   - Update status again to "Placed (Selected)"
   - Switch back to admin window
   - **Wait 10 seconds** (or click "🔄 Refresh Now")
   - ✅ Status should update to "Placed" with green badge
   - ✅ "Last updated" timestamp should change

---

### 4️⃣ Test All Status Types

Update the student application through different statuses and verify colors:

| Status | Color | Badge |
|--------|-------|-------|
| Applied | Blue | 🔵 |
| In Progress | Yellow | 🟡 |
| Placed | Green | 🟢 |
| Rejected | Red | 🔴 |

**Steps:**
1. Student: Update status to each type
2. Admin: Wait 10 seconds or click refresh
3. ✅ Verify correct color appears each time

---

### 5️⃣ Test Refresh Features

**Student Dashboard:**
- Make a status change
- Click "🔄 Refresh" button
- ✅ Status updates immediately

**Admin Dashboard:**
- Note the "Last updated" time
- Wait 10 seconds
- ✅ Time should update automatically
- Click "🔄 Refresh Now"
- ✅ Time updates immediately

---

## Expected Results Summary

✅ **Student can update status** - Changes saved to database
✅ **Admin sees auto-refresh** - Updates every 10 seconds  
✅ **Manual refresh works** - Both dashboards have refresh buttons
✅ **Timestamp updates** - Admin sees when data was last refreshed
✅ **Color coding works** - Each status has correct color
✅ **No errors** - All operations complete successfully

---

## Troubleshooting

### If status doesn't update on admin dashboard:

1. **Check Network Tab:**
   - Open browser DevTools (F12)
   - Go to Network tab
   - Click refresh on admin dashboard
   - ✅ Should see request to `/admin/applications`
   - ✅ Response should contain updated status

2. **Check Console:**
   - Look for any JavaScript errors
   - Should see no red errors

3. **Verify Database:**
   ```sql
   USE placement_db;
   SELECT a.id, u.name, c.name, a.status, a.applied_at 
   FROM applications a
   JOIN users u ON a.student_id = u.id
   JOIN companies c ON a.company_id = c.id
   ORDER BY a.applied_at DESC
   LIMIT 5;
   ```
   - ✅ Status should be updated in database

### If auto-refresh isn't working:

1. Make sure you're on the "Applications" tab in admin dashboard
2. Check browser console for errors
3. Try manual refresh button to verify data is updating

### If student can't update status:

1. Check browser console for errors
2. Verify student is logged in (check localStorage)
3. Make sure application exists (check "My Applications" tab)

---

## Quick Verification Checklist

- [ ] Servers are running
- [ ] Student can login
- [ ] Student can apply to companies
- [ ] Student can see applications in "My Applications" tab
- [ ] Student can click "Update Status" button
- [ ] Status update modal opens
- [ ] Student can select new status and submit
- [ ] Success message appears
- [ ] Admin can login in separate browser
- [ ] Admin can see all applications
- [ ] Admin sees "Last updated" timestamp
- [ ] Admin auto-refresh works (10 seconds)
- [ ] Admin manual refresh button works
- [ ] Status colors match (green=placed, red=rejected, yellow=in progress, blue=applied)
- [ ] No console errors in either dashboard

---

## Support

If you encounter any issues:

1. Check `STATUS_UPDATE_FIX.md` for detailed technical information
2. Review server logs for backend errors
3. Check browser console for frontend errors
4. Verify database connection is working

**All tests passing? Congratulations! The status update synchronization is working perfectly!** 🎉
