# 🔗 Connect Project to MySQL DBMS Database

## ⚡ **AUTOMATIC SETUP (Recommended)**

Run this PowerShell script - it will do everything automatically:

```powershell
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system
.\setup_database.ps1
```

**What it does:**
- ✅ Imports all tables into your **DBMS** database
- ✅ Creates 3 triggers
- ✅ Adds sample data (1 admin + 5 companies)
- ✅ Updates backend `.env` with your MySQL password
- ✅ Configures database name to **DBMS**

---

## 🖱️ **MANUAL SETUP (Alternative)**

If the automatic script doesn't work:

### **Step 1: Import in MySQL Workbench**

1. Open **MySQL Workbench**
2. Connect to your MySQL server
3. Click **File** → **Open SQL Script**
4. Select: `C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\database\setup_for_DBMS.sql`
5. Click **⚡ Execute** (Lightning bolt icon)

### **Step 2: Update Backend Configuration**

Edit `server\.env` file and replace `your_mysql_password` with your actual MySQL password:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=DBMS
JWT_SECRET=supersecretkey123456
PORT=5000
```

---

## ✅ **Verify Connection**

Run in MySQL Workbench:

```sql
USE DBMS;
SHOW TABLES;
```

You should see:
- ✅ users
- ✅ student_details
- ✅ companies
- ✅ applications
- ✅ placement_rounds

**Check data:**
```sql
SELECT * FROM users;      -- Should show 1 admin
SELECT * FROM companies;  -- Should show 5 companies
```

---

## 🚀 **Start the Application**

### **Terminal 1 - Backend**
```powershell
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\server
npm install
npm start
```

### **Terminal 2 - Frontend**
```powershell
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system\client
npm install
npm run dev
```

### **Open Browser**
- URL: `http://localhost:3000`
- Admin Login: `admin@placement.com` / `admin123`

---

## 🎯 **Current Configuration**

✅ **Database:** DBMS  
✅ **Host:** localhost  
✅ **User:** root  
✅ **Tables:** 5  
✅ **Triggers:** 3  
✅ **Backend Port:** 5000  
✅ **Frontend Port:** 3000  

---

## 🐛 **Troubleshooting**

### Database connection error?
- Verify MySQL is running
- Check password in `server\.env`
- Confirm database DBMS exists

### Tables not found?
- Re-run the SQL script
- Make sure you selected database: `USE DBMS;`

### Backend won't start?
```powershell
cd server
npm install
# Check .env file has correct password
npm start
```

---

## 📞 **Need Help?**

Check these files:
- Database setup: `database/setup_for_DBMS.sql`
- Backend config: `server/.env`
- Full documentation: `README.md`
