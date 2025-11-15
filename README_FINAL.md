# ✅ Placement System - Ready to Use!

## 🎉 System Status

**Everything is set up and running!**

- ✅ Database created and configured
- ✅ Backend server running on port 5000
- ✅ Frontend server running on port 3000
- ✅ All triggers installed correctly
- ✅ Sample companies loaded
- ✅ Admin account ready

## 🚀 Quick Start

### Option 1: Use the START script (Easiest)
```powershell
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system
.\START.ps1
```

### Option 2: Use restart.bat
Double-click: `restart.bat`

### Option 3: Manual start
**Terminal 1 - Backend:**
```powershell
cd server
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd client
npm run dev
```

## 🌐 Access the Application

**Open browser:** http://localhost:3000

## 👤 Login Credentials

### Admin Account
- Email: `admin@placement.com`
- Password: `admin123`

### Student Account
- Sign up with your own credentials
- Or use any test account you create

## 📋 Features

### For Students:
1. **Sign up** and create account
2. **Update profile** (USN, CGPA, Department, Phone)
3. **View companies** and see eligibility
4. **Apply to companies**
5. **Track applications** status
6. **Update application status** (Applied → In Progress → Placed/Rejected)

### For Admin:
1. **Dashboard** with statistics
2. **View all students** and their details
3. **Manage companies** (Add/Delete)
4. **View all applications**
5. **Export reports** (CSV and PDF)
   - Applications report
   - Students report

## 🗄️ Database

- **Database Name:** placement_db
- **Tables:** users, student_details, companies, applications, placement_rounds
- **Triggers:** 3 triggers installed
- **Sample Data:** 5 companies, 1 admin user

## 🔧 Troubleshooting

### Port Already in Use Error
Run the START.ps1 script - it automatically kills old processes

Or manually:
```powershell
Get-Process -Name node | Stop-Process -Force
```

### Database Connection Error
Check server/.env file has correct MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Sanvibhat@23
DB_NAME=placement_db
JWT_SECRET=supersecretkey123456
PORT=5000
```

### Frontend Not Loading
1. Clear browser cache (Ctrl+Shift+Delete)
2. Try incognito mode
3. Check if port 3000 is free

### Signup Not Working
- Database is already set up correctly!
- Make sure both servers are running
- Use a unique email address

### Update Status Not Working
- Check browser console (F12) for errors
- Make sure you're logged in
- Verify the backend is running

## 📁 Project Structure

```
placement-system/
├── server/              # Backend (Node.js + Express)
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication
│   ├── config/          # Database connection
│   └── .env            # Environment variables
├── client/              # Frontend (React + Vite)
│   └── src/
│       ├── pages/       # UI pages
│       └── utils/       # API utilities
├── database/            # SQL files
│   ├── schema.sql      # Database structure
│   ├── triggers.sql    # Triggers
│   └── fix_database.sql # Fix script
├── START.ps1           # Quick start script
└── restart.bat         # Batch restart script
```

## 🎯 Common Tasks

### Add a New Company (Admin)
1. Login as admin
2. Go to "Companies" tab
3. Click "+ Add Company"
4. Fill details and submit

### Apply to Company (Student)
1. Login as student
2. Update your profile with CGPA
3. Go to "All Companies"
4. Click "Apply Now" on desired company

### Update Application Status (Student)
1. Go to "My Applications" tab
2. Click "Update" button
3. Select new status
4. Click "Update Status"

### Export Reports (Admin)
1. Login as admin
2. Go to "Reports" tab
3. Click desired export button (CSV/PDF)

## 📊 Sample Companies

The system comes with 5 pre-loaded companies:
1. Google - 25 LPA - Software Engineer
2. Microsoft - 20 LPA - Software Developer
3. Amazon - 22 LPA - SDE-1
4. TCS - 3.5 LPA - Systems Engineer
5. Infosys - 4 LPA - Software Engineer

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API endpoints
- Session management

## ⚡ Performance Tips

1. Keep both server windows open while using the app
2. Refresh browser if data doesn't update
3. Don't close server terminals
4. Clear browser cache if UI looks weird

## 🎓 For Demonstration

### Demo Flow:
1. Show admin dashboard with statistics
2. Add a new company as admin
3. Register a new student
4. Update student profile
5. Apply to companies
6. Update application status
7. Show reports export feature

### Demo Credentials:
- Admin: admin@placement.com / admin123
- Create students on the fly during demo

## 📞 Quick Commands

### Check if servers are running:
```powershell
Test-NetConnection localhost -Port 5000
Test-NetConnection localhost -Port 3000
```

### View running servers:
```powershell
Get-Process -Name node
```

### Stop all servers:
```powershell
Get-Process -Name node | Stop-Process -Force
```

### Restart servers:
```powershell
.\START.ps1
```

## ✨ You're All Set!

Everything is configured and ready to use. Just run `START.ps1` and open http://localhost:3000 in your browser!

Enjoy your Placement Management System! 🚀
