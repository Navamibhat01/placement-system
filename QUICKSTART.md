# ⚡ Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Setup Database (2 minutes)

Open MySQL and run:

```sql
CREATE DATABASE placement_db;
USE placement_db;
```

Then execute:
- `database/schema.sql`
- `database/triggers.sql`

### Step 2: Start Backend (1 minute)

```powershell
cd server
npm install
# Edit .env with your MySQL password
npm start
```

✅ Backend running at `http://localhost:5000`

### Step 3: Start Frontend (1 minute)

Open new terminal:

```powershell
cd client
npm install
npm run dev
```

✅ Frontend running at `http://localhost:3000`

---

## 🎯 First Login

### Admin Access
- Email: `admin@placement.com`
- Password: `admin123`

### Student Access
- Click "Sign up" and create an account

---

## ✅ Verify Everything Works

1. ✅ Login as admin → See dashboard with statistics
2. ✅ Add a test company
3. ✅ Register as student
4. ✅ Update student profile with CGPA
5. ✅ Apply to a company
6. ✅ Export CSV report

---

## 🐛 Common Issues

**MySQL Connection Failed?**
```powershell
# Check server/.env has correct MySQL password
```

**Port Already in Use?**
```powershell
# Change PORT in server/.env to 5001
# Change VITE_API_URL in client/.env to http://localhost:5001/api
```

**Dependencies Missing?**
```powershell
cd server && npm install
cd ../client && npm install
```

---

## 📁 Project Location

```
C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system
```

---

## 🎉 You're All Set!

Open `http://localhost:3000` and start using the system!

For detailed documentation, see `README.md`
