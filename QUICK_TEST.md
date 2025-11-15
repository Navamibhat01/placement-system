# Quick Test Guide - All Bug Fixes

## Start the System

```powershell
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system
.\start-servers.ps1
```

Wait 15 seconds for both servers to start.

---

## Test 1: Signup ✅ (FIXED)

1. Open browser: http://localhost:5173/signup
2. Fill in:
   - Name: John Doe
   - Email: john@test.com
   - Password: test123
   - Confirm: test123
3. Click "Sign Up"
4. ✅ Should see: "Registration successful! Please login."

---

## Test 2: Login & Apply

1. Go to: http://localhost:5173/login
2. Login with: john@test.com / test123
3. Click "📋 All Companies" tab
4. Click "Apply Now" on any company
5. ✅ Should see: "Application submitted successfully!"

---

## Test 3: Delete Application ✅ (NEW FEATURE)

1. Click "📊 My Applications" tab
2. You should see your application
3. Click "Delete" button (red button)
4. Confirm deletion
5. ✅ Should see: "Application deleted successfully!"
6. ✅ Application disappears from list
7. Go back to "All Companies" - you can now reapply

---

## Test 4: Update Status ✅ (FIXED)

1. Apply to a company again
2. Go to "📊 My Applications"
3. Click "Update" button (purple button)
4. Select "In Progress (Shortlisted)"
5. Click "Update Status"
6. ✅ Should see: "Status updated successfully!"
7. Click "🔄 Refresh" button at top
8. ✅ Status should show yellow "In Progress" badge

---

## Test 5: Admin View - Real-Time Sync ✅ (FIXED)

1. **Keep student browser open**
2. **Open NEW browser** (Incognito/Private mode)
3. Go to: http://localhost:5173/login?role=admin
4. Login as admin:
   - Email: admin@placement.com
   - Password: admin123
5. Click "📝 All Applications" tab
6. ✅ You should see John Doe's application with "In Progress" status
7. ✅ Notice "Last updated" timestamp at the top
8. ✅ Notice "Auto-refreshes every 10s" message

**Test auto-refresh:**
1. Switch to student browser
2. Update status to "Placed (Selected)"
3. Switch back to admin browser
4. **Wait 10 seconds** (or click "🔄 Refresh Now")
5. ✅ Status should update to green "Placed" badge
6. ✅ "Last updated" timestamp should change

---

## Quick Checklist

- [ ] Signup creates account successfully
- [ ] Login works
- [ ] Can apply to companies
- [ ] Can delete applications
- [ ] Delete button appears in "My Applications"
- [ ] Confirmation dialog shows before delete
- [ ] Can update application status
- [ ] Status colors are correct (blue/yellow/green/red)
- [ ] Admin can see all applications
- [ ] Admin auto-refresh works (10 seconds)
- [ ] Manual refresh buttons work
- [ ] "Last updated" timestamp shows

---

## Expected Status Colors

| Status | Color | Badge |
|--------|-------|-------|
| Applied | Blue | 🔵 |
| In Progress | Yellow | 🟡 |
| Placed | Green | 🟢 |
| Rejected | Red | 🔴 |

---

## Troubleshooting

### Problem: "Server error during signup"
**Solution:** 
- Check if database is running
- Check server console for errors
- Verify `student_details` table exists

### Problem: Delete button not showing
**Solution:**
- Clear browser cache (Ctrl+Shift+R)
- Check browser console for errors
- Restart servers

### Problem: Status not updating for admin
**Solution:**
- Make sure you're on "All Applications" tab
- Wait 10 seconds for auto-refresh
- Or click "🔄 Refresh Now" button
- Check "Last updated" timestamp changes

### Problem: Can't see refresh button
**Solution:**
- Clear browser cache
- Restart client server:
  ```powershell
  cd client
  npm run dev
  ```

---

## All Features Working? 🎉

If all tests pass:
- ✅ Signup works
- ✅ Delete works  
- ✅ Status update works
- ✅ Admin sync works

**Your system is fully functional!**

For detailed information, see `BUG_FIXES.md`
