# AI Face Detection Attendance System

A complete web application for managing student attendance using AI-powered face detection technology.

## Features

- **Authentication & Authorization**
  - Role-based access control (Admin, Teacher, Student)
  - Secure JWT-based authentication
  - Password hashing with bcrypt

- **Face Detection**
  - Real-time face detection via webcam
  - Batch image upload and processing
  - Face enrollment and recognition
  - Confidence scoring for detection accuracy

- **Attendance Management**
  - Manual attendance marking
  - Bulk attendance import
  - Attendance history tracking
  - Daily/Monthly reports

- **Student Management**
  - Student profile management
  - Class and section organization
  - Search and filter functionality
  - Face data enrollment

- **Reports & Analytics**
  - Attendance reports by student and class
  - Monthly attendance summaries
  - Attendance percentages and statistics
  - CSV export functionality

## Architecture

```
AttendanceAI/
├── backend/                 # Express.js + MongoDB backend
│   ├── models/             # Database models
│   ├── controllers/        # Business logic
│   ├── routes/            # API endpoints
│   ├── middleware/        # Authentication & authorization
│   ├── utils/             # Helper functions
│   ├── server.js          # Main server file
│   └── package.json       # Dependencies
│
├── frontend/              # React + Tailwind CSS frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── utils/         # API calls and helpers
│   │   ├── App.jsx        # Main app component
│   │   └── index.js       # React root
│   ├── public/            # Static files
│   └── package.json       # Dependencies
│
└── README.md              # This file
```

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling

### Frontend
- **React 18** - UI library
- **React Router 6** - Navigation
- **Tailwind CSS** - Styling (utility-first, no custom CSS)
- **Axios** - HTTP client
- **Chart.js** - Data visualization (optional)

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
MONGO_URI=mongodb://localhost:27017/attendance-ai
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

4. (Optional) Seed database with demo data:
```bash
node -e "require('dotenv').config(); const mongoose = require('mongoose'); const seedDatabase = require('./seedDatabase'); mongoose.connect(process.env.MONGO_URI).then(() => seedDatabase()).catch(err => console.error(err));"
```

5. Start the backend server:
```bash
npm run dev
# or
npm start
```

Backend will run at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

Frontend will run at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student details
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `POST /api/students/:id/face` - Store face descriptor

### Attendance
- `POST /api/attendance` - Mark attendance
- `POST /api/attendance/bulk` - Bulk mark attendance
- `GET /api/attendance/student/:studentId` - Get student attendance
- `GET /api/attendance/class/:classSection` - Get class attendance
- `PUT /api/attendance/:id` - Update attendance

### Face Detection
- `POST /api/face-detection/detect` - Detect and mark attendance
- `POST /api/face-detection/enroll` - Enroll face
- `POST /api/face-detection/batch-detect` - Batch detection
- `GET /api/face-detection/status` - Check enrollment status

### Reports
- `GET /api/reports/student/:studentId` - Student report
- `GET /api/reports/class/:classSection` - Class report
- `GET /api/reports/export` - Export to CSV
- `GET /api/reports/stats/overall` - Overall statistics

## Default Demo Credentials

- **Admin**: admin@test.com / password123
- **Teacher**: teacher@test.com / password123
- **Student**: student1@test.com / password123 (and student2-5)

## Key Features Explained

### Face Detection Flow
1. Teacher starts camera and enters class/subject info
2. Student's face is captured via webcam
3. System compares face descriptor with enrolled students
4. If match found (confidence > 60%), attendance is marked automatically
5. Confidence scores indicate accuracy level

### Attendance Marking
- **Real-time**: Turn on camera, capture face, auto-mark
- **Batch Upload**: Upload image file, process multiple faces
- **Manual**: Teachers can manually mark attendance for students

### Role-Based Dashboard
- **Admin**: Full system access, manage all students and reports
- **Teacher**: Mark attendance, view reports, manage their class
- **Student**: View personal attendance and reports

## Styling Notes

The frontend uses **Tailwind CSS utility classes only** - NO custom CSS files. All styling is purely from Tailwind's extensive utility library including:
- Flexbox and Grid layouts
- Color schemes and gradients
- Spacing and sizing
- Shadows and borders
- Responsive breakpoints (sm, md, lg, xl)
- Hover and focus states

## Security Features

- JWT authentication with 7-day expiration
- Password hashing with bcrypt (10 salt rounds)
- Role-based access control (RBAC)
- Protected API endpoints
- Environment variables for sensitive data

## Future Enhancements

- [ ] Real face-api.js integration for actual face recognition
- [ ] Multi-camera support for large classrooms
- [ ] Mobile app for students
- [ ] Email notifications for attendance alerts
- [ ] Biometric integration
- [ ] Advanced analytics and predictions
- [ ] Video recording for attendance verification
- [ ] Automated reminders for absent students

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGO_URI in .env
- For Atlas, ensure IP whitelist includes your machine

### Port Already in Use
- Change PORT in .env (backend)
- Change port in package.json scripts (frontend)
- Or kill process: `lsof -ti:5000 | xargs kill -9`

### CORS Issues
- Backend already has CORS enabled
- Check frontend API_URL matches backend

### Face Detection Not Working
- Ensure camera permissions are granted
- Check browser console for errors
- Face descriptors must be enrolled first

## File Structure Reference

### Backend Models
- `User.js` - User authentication and profile
- `Student.js` - Student information with face data
- `Attendance.js` - Attendance records
- `Class.js` - Class/Section information
- `Report.js` - Generated reports

### Frontend Pages
- `Login.jsx` - Authentication page
- `Dashboard.jsx` - Main dashboard with stats
- `FaceDetection.jsx` - Face detection interface
- `Students.jsx` - Student management
- `Attendance.jsx` - Attendance marking
- `Reports.jsx` - Report generation
- `MyAttendance.jsx` - Student attendance view

## Contributing

Feel free to fork, modify, and submit pull requests!

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please create an issue in the repository or contact the development team.

---

**Built with ❤️ for efficient attendance management**
