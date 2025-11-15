# 🎓 Placement Management System

A full-stack web application for managing college placement processes with MySQL database, Node.js backend, and React frontend.

## 🚀 Features

### Student Features
- ✅ Register and login with JWT authentication
- ✅ Update personal profile (USN, CGPA, Department, Phone)
- ✅ View eligible companies based on CGPA
- ✅ Apply to companies
- ✅ Track application status and placement rounds

### Admin Features
- ✅ View dashboard with statistics
- ✅ Manage all students and companies
- ✅ Add/Update/Delete companies
- ✅ Update placement round statuses
- ✅ Export reports in CSV and PDF formats

### Technical Features
- 🔒 JWT-based authentication
- 🗄️ MySQL database with triggers
- 📊 Real-time data synchronization
- 📱 Responsive Tailwind CSS design
- 🔄 Automated placement status updates via triggers

---

## 📂 Project Structure

```
placement-system/
├── server/                 # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js          # MySQL connection
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth middleware
│   ├── routes/            # API routes
│   ├── index.js           # Server entry point
│   ├── package.json
│   └── .env
├── client/                # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/         # React pages
│   │   ├── utils/         # API utilities
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── .env
└── database/              # SQL files
    ├── schema.sql         # Database schema
    └── triggers.sql       # MySQL triggers
```

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MySQL2** - Database driver
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **json2csv** - CSV export
- **pdfkit** - PDF generation

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v8 or higher) - [Download](https://dev.mysql.com/downloads/)
- **npm** or **yarn** package manager

---

## 🔧 Installation & Setup

### 1️⃣ Clone or Navigate to Project

```bash
cd C:\Users\Administrator\OneDrive\Desktop\DBMS\placement-system
```

### 2️⃣ Setup MySQL Database

1. **Start MySQL Server**
   - Open MySQL Workbench or command line
   
2. **Create Database and Import Schema**

```bash
mysql -u root -p
```

Then run:

```sql
source database/schema.sql
source database/triggers.sql
```

**OR** manually execute the SQL files in MySQL Workbench.

3. **Verify Database**

```sql
USE placement_db;
SHOW TABLES;
-- You should see: users, student_details, companies, applications, placement_rounds
```

### 3️⃣ Setup Backend Server

```bash
cd server
npm install
```

**Configure Environment Variables:**

Edit `server/.env` with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=placement_db
JWT_SECRET=supersecretkey123456
PORT=5000
```

**Start Backend Server:**

```bash
npm start
```

Server will run at `http://localhost:5000`

### 4️⃣ Setup Frontend Client

Open a **new terminal**:

```bash
cd client
npm install
```

**Start Frontend Development Server:**

```bash
npm run dev
```

Frontend will run at `http://localhost:3000`

---

## 🎯 Usage

### Default Admin Login

After importing the schema, you can login as admin:

- **Email:** `admin@placement.com`
- **Password:** `admin123`

### Student Registration

1. Go to Home Page → Click "Student Portal"
2. Click "Sign up here"
3. Fill in details and register
4. Login with your credentials

### Student Workflow

1. **Update Profile** - Add USN, CGPA, Department, Phone
2. **Browse Companies** - View eligible companies based on your CGPA
3. **Apply** - Click "Apply Now" on eligible companies
4. **Track Applications** - View application status and round progress

### Admin Workflow

1. **Dashboard** - View statistics (students, companies, placements)
2. **Manage Students** - View all registered students
3. **Manage Companies** - Add/Delete companies
4. **Export Reports** - Download CSV or PDF reports

---

## 🔑 API Endpoints

### Authentication
- `POST /api/signup` - Register new user
- `POST /api/login` - Login user

### Student Routes
- `GET /api/students/:id` - Get student profile
- `PUT /api/students/:id` - Update student profile
- `GET /api/students/:id/companies` - Get eligible companies
- `GET /api/students/:id/applications` - Get student applications
- `POST /api/students/apply` - Apply to company

### Admin Routes
- `GET /api/admin/overview` - Dashboard stats
- `GET /api/admin/students` - All students
- `GET /api/admin/companies` - All companies
- `POST /api/admin/companies` - Add company
- `PUT /api/admin/companies/:id` - Update company
- `DELETE /api/admin/companies/:id` - Delete company
- `GET /api/admin/export/csv` - Export CSV
- `GET /api/admin/export/pdf` - Export PDF

---

## 🗄️ Database Schema

### Tables

1. **users** - Stores user accounts (students & admins)
2. **student_details** - Additional student information
3. **companies** - Company listings
4. **applications** - Student applications to companies
5. **placement_rounds** - Track interview rounds

### Triggers

1. **create_student_details** - Auto-creates student_details entry on signup
2. **update_placement_status** - Auto-updates application status when HR round cleared
3. **create_placement_round** - Auto-creates placement_rounds entry on application

---

## 🧪 Testing the Application

### Test Admin Features
1. Login as admin
2. Add a new company (e.g., "Test Corp", Role: "Developer", Package: "10 LPA", CGPA: 7.0)
3. View students list
4. Export CSV/PDF reports

### Test Student Features
1. Register a new student account
2. Login and update profile (set CGPA to 7.5+)
3. Browse companies - you should see companies with eligibility ≤ 7.5
4. Apply to a company
5. Check "My Applications" tab

### Test Triggers
1. As admin, go to a student's application in the database
2. Update their HR round to "Cleared"
3. Check that the application status automatically changes to "Placed"

---

## 🚨 Troubleshooting

### Backend Issues

**Error: "ER_NOT_SUPPORTED_AUTH_MODE"**
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

**Error: "Cannot connect to MySQL"**
- Verify MySQL is running
- Check credentials in `server/.env`
- Ensure database `placement_db` exists

### Frontend Issues

**Error: "Module not found"**
```bash
cd client
npm install
```

**CORS Issues**
- Backend has CORS enabled by default
- Ensure backend is running on port 5000

---

## 📦 Production Build

### Build Frontend
```bash
cd client
npm run build
```

Output will be in `client/dist/`

### Deploy Backend
Set environment variables on your hosting platform and run:
```bash
cd server
npm start
```

---

## 🎓 Sample Data

The schema includes:
- 1 Admin user
- 5 Sample companies (Google, Microsoft, Amazon, TCS, Infosys)

Students can register themselves via the signup page.

---

## 🤝 Contributing

Feel free to fork this project and make improvements!

---

## 📝 License

This project is created for educational purposes.

---

## 👨‍💻 Author

Built with ❤️ for DBMS Project

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all prerequisites are installed
3. Ensure MySQL database is properly configured
4. Check that both frontend and backend servers are running

---

## 🎉 Enjoy!

Your Placement Management System is now ready to use! 🚀
