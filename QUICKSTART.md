# Quick Start Guide

## Installation & Setup

### Step 1: Install MongoDB
If you don't have MongoDB installed locally:

**Option A: Local Installation**
- Download from https://www.mongodb.com/try/download/community
- Follow installation guide for your OS
- Run mongod service

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update MONGO_URI in backend/.env

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file with your MongoDB URI
echo "MONGO_URI=mongodb://localhost:27017/attendance-ai" > .env
echo "JWT_SECRET=your_super_secret_key_12345" >> .env
echo "PORT=5000" >> .env
echo "NODE_ENV=development" >> .env

# Optional: Seed database with demo data
npm run seed
# If seed script not in package.json, use:
# node -e "require('dotenv').config(); const mongoose = require('mongoose'); const seedDatabase = require('./seedDatabase'); mongoose.connect(process.env.MONGO_URI).then(() => seedDatabase().then(() => process.exit(0))).catch((err) => { console.error(err); process.exit(1); });"

# Start backend server
npm run dev
# Server will be at http://localhost:5000
```

### Step 3: Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
# App will open at http://localhost:3000
```

## Demo Credentials

After seeding, use these to login:

```
Admin User:
  Email: admin@test.com
  Password: password123

Teacher:
  Email: teacher@test.com
  Password: password123

Students:
  Email: student1@test.com - student5@test.com
  Password: password123 (all same)
```

## API Testing with cURL

```bash
# Register new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@test.com",
    "password": "password123",
    "role": "student",
    "phone": "1234567890"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "password": "password123"
  }'

# Get all students (requires token)
curl -X GET http://localhost:5000/api/students \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Project Structure Overview

```
AttendanceAI/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with auth
│   │   ├── Student.js       # Student with face data
│   │   ├── Attendance.js    # Attendance records
│   │   ├── Class.js         # Class information
│   │   └── Report.js        # Report data
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── attendanceController.js
│   │   ├── faceDetectionController.js
│   │   └── reportController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── faceDetectionRoutes.js
│   │   └── reportRoutes.js
│   ├── middleware/
│   │   └── auth.js          # JWT & role middleware
│   ├── utils/
│   │   ├── tokenUtils.js
│   │   └── multerConfig.js
│   ├── server.js            # Main Express app
│   ├── seedDatabase.js      # Demo data
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FaceDetection.jsx
│   │   │   ├── Students.jsx
│   │   │   ├── Attendance.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── MyAttendance.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── utils/
│   │   │   ├── api.js       # API client
│   │   │   └── auth.js      # Auth hook
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## Features by Role

### Admin Dashboard
- View system statistics
- Manage all students
- Access all reports
- Face detection control
- Export data

### Teacher Dashboard
- Mark attendance (real-time or batch)
- View class reports
- Monitor face enrollment status
- Export attendance data
- Student management

### Student Dashboard
- View personal attendance
- Check attendance percentage
- View attendance history
- See dates and statuses

## Database Schema

### User Collection
```
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'admin' | 'teacher' | 'student',
  phone: String,
  profileImage: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Student Collection
```
{
  userId: ObjectId -> User,
  rollNumber: String (unique),
  classSection: String,
  department: String,
  semester: Number,
  faceDescriptor: [Number] (128-dim array),
  faceImageUrl: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance Collection
```
{
  studentId: ObjectId -> Student,
  classSection: String,
  subject: String,
  date: Date,
  status: 'present' | 'absent' | 'late',
  markedBy: ObjectId -> User,
  faceMatchConfidence: Number (0-1),
  detectionMethod: 'face-detection' | 'manual' | 'batch-upload',
  createdAt: Date,
  updatedAt: Date
}
```

## Common Issues & Solutions

### 1. **MongoDB Connection Failed**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
Solution: Start MongoDB service
```bash
# macOS
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

### 2. **Port 5000 Already in Use**
```bash
# Kill process on port 5000
# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
```

### 3. **npm install Fails**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### 4. **Face Detection Not Working**
- Ensure browser camera permissions are granted
- Check browser console for WebRTC errors
- Verify webcam is working in other apps first

### 5. **CORS Error**
- Backend CORS is pre-configured
- If still issues, check API_URL in frontend

## Environment Variables Reference

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/attendance-ai
JWT_SECRET=your_very_secret_key
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Performance Tips

1. **Face Detection**: Pre-enroll all students before batch processing
2. **Database**: Create indexes on frequently queried fields
3. **Frontend**: Use React DevTools to identify performance bottlenecks
4. **Backend**: Use MongoDB indexing for attendance date queries

## Next Steps

1. ✅ Install MongoDB
2. ✅ Set up backend with npm install
3. ✅ Configure environment variables
4. ✅ Seed database with demo data
5. ✅ Start backend server
6. ✅ Set up frontend with npm install
7. ✅ Start frontend development server
8. ✅ Login with demo credentials
9. ✅ Explore all features
10. ✅ Customize as needed

## Need Help?

- Check frontend console: F12 > Console tab
- Check backend terminal: npm run dev output
- Check MongoDB: `mongo` or MongoDB Compass GUI
- Read error messages carefully - they're usually descriptive

Happy coding! 🚀
