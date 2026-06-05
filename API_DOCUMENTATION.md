# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 1. Authentication Endpoints

### Register User
**POST** `/auth/register`

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "phone": "1234567890"
}
```

Response:
```json
{
  "user": {
    "id": "ObjectId",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  },
  "token": "jwt_token_here"
}
```

### Login User
**POST** `/auth/login`

Request body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "user": {
    "id": "ObjectId",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "phone": "1234567890",
    "profileImage": "url"
  },
  "token": "jwt_token_here"
}
```

### Get Profile
**GET** `/auth/profile` (Protected)

Response:
```json
{
  "user": { /* user object */ },
  "student": { /* student object if student role */ }
}
```

### Update Profile
**PUT** `/auth/profile` (Protected)

Request body:
```json
{
  "name": "Jane Doe",
  "phone": "0987654321",
  "profileImage": "base64_or_url"
}
```

---

## 2. Student Endpoints

### Get All Students
**GET** `/students?classSection=CS101&semester=3` (Protected)

Query Parameters:
- `classSection` (optional)
- `semester` (optional)

Response:
```json
[
  {
    "_id": "ObjectId",
    "userId": {
      "_id": "ObjectId",
      "name": "John",
      "email": "john@test.com",
      "phone": "1234567890"
    },
    "rollNumber": "STU-1001",
    "classSection": "CS101",
    "department": "Computer Science",
    "semester": 3,
    "faceDescriptor": [],
    "faceImageUrl": ""
  }
]
```

### Get Student by ID
**GET** `/students/:id` (Protected)

### Update Student
**PUT** `/students/:id` (Protected - Admin/Teacher only)

Request body:
```json
{
  "classSection": "CS102",
  "department": "CS",
  "semester": 4,
  "parentPhone": "9876543210",
  "faceImageUrl": "url"
}
```

### Delete Student
**DELETE** `/students/:id` (Protected - Admin only)

### Store Face Descriptor
**POST** `/students/:id/face` (Protected - Admin/Teacher only)

Request body:
```json
{
  "faceDescriptor": [0.1, 0.2, ...], // 128-dimensional array
  "faceImageUrl": "base64_or_url"
}
```

### Search Students
**GET** `/students/search?rollNumber=STU-1001&email=john` (Protected)

Query Parameters:
- `rollNumber` (optional)
- `email` (optional)

---

## 3. Attendance Endpoints

### Mark Attendance
**POST** `/attendance` (Protected - Admin/Teacher only)

Request body:
```json
{
  "studentId": "ObjectId",
  "classSection": "CS101",
  "subject": "Mathematics",
  "status": "present",
  "detectionMethod": "face-detection",
  "faceMatchConfidence": 0.95
}
```

### Bulk Mark Attendance
**POST** `/attendance/bulk` (Protected - Admin/Teacher only)

Request body:
```json
{
  "attendanceData": [
    {
      "studentId": "ObjectId",
      "classSection": "CS101",
      "subject": "Mathematics",
      "status": "present"
    }
  ]
}
```

### Get Attendance by Student
**GET** `/attendance/student/:studentId?startDate=2024-01-01&endDate=2024-01-31&subject=Mathematics` (Protected)

Query Parameters:
- `startDate` (optional, ISO format)
- `endDate` (optional, ISO format)
- `subject` (optional)

### Get Attendance by Class
**GET** `/attendance/class/:classSection?date=2024-01-15&subject=Mathematics` (Protected)

Query Parameters:
- `date` (optional)
- `subject` (optional)

### Update Attendance
**PUT** `/attendance/:id` (Protected - Admin/Teacher only)

Request body:
```json
{
  "status": "absent"
}
```

### Get Attendance Summary
**GET** `/attendance/summary/stats?classSection=CS101&month=1&year=2024` (Protected)

---

## 4. Face Detection Endpoints

### Detect and Mark Attendance
**POST** `/face-detection/detect` (Protected - Admin/Teacher only)

Request body:
```json
{
  "faceDescriptor": [0.1, 0.2, ...], // 128-dim array
  "classSection": "CS101",
  "subject": "Mathematics"
}
```

Response:
```json
{
  "message": "Attendance marked successfully",
  "student": {
    "id": "ObjectId",
    "rollNumber": "STU-1001"
  },
  "confidence": 0.95,
  "attendance": { /* attendance object */ }
}
```

### Enroll Face
**POST** `/face-detection/enroll` (Protected - Admin/Teacher only)

Request body:
```json
{
  "studentId": "ObjectId",
  "faceDescriptor": [0.1, 0.2, ...],
  "faceImage": "base64_or_url"
}
```

### Batch Face Detection
**POST** `/face-detection/batch-detect` (Protected - Admin/Teacher only)

Request body:
```json
{
  "detections": [
    { "faceDescriptor": [...] },
    { "faceDescriptor": [...] }
  ],
  "classSection": "CS101",
  "subject": "Mathematics"
}
```

### Get Face Enrollment Status
**GET** `/face-detection/status` (Protected - Admin/Teacher only)

Response:
```json
{
  "totalStudents": 50,
  "enrolled": 45,
  "notEnrolled": 5,
  "enrollmentPercentage": "90.00"
}
```

---

## 5. Report Endpoints

### Get Student Report
**GET** `/reports/student/:studentId?month=1&year=2024` (Protected)

Response:
```json
{
  "studentId": "ObjectId",
  "month": 1,
  "year": 2024,
  "totalClasses": 20,
  "presentCount": 18,
  "absentCount": 2,
  "lateCount": 0,
  "attendancePercentage": "90.00",
  "details": [ /* attendance objects */ ]
}
```

### Get Class Report
**GET** `/reports/class/:classSection?month=1&year=2024` (Protected - Admin/Teacher only)

Response:
```json
{
  "classSection": "CS101",
  "month": 1,
  "year": 2024,
  "totalStudents": 50,
  "reportByStudent": {
    "STU-1001": {
      "present": 18,
      "absent": 2,
      "late": 0,
      "total": 20,
      "percentage": "90.00"
    }
  }
}
```

### Export Attendance Data
**GET** `/reports/export?classSection=CS101&month=1&year=2024` (Protected - Admin/Teacher only)

Returns: CSV file download

### Get Overall Statistics
**GET** `/reports/stats/overall` (Protected)

Response:
```json
{
  "totalStudents": 150,
  "totalAttendanceRecords": 3000,
  "averageAttendanceThisMonth": "87.50",
  "totalAttendanceRecordsThisMonth": 500
}
```

---

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden (Access denied)
- `404` - Not Found
- `500` - Server Error

---

## Error Response Format

```json
{
  "message": "Error description"
}
```

---

## Example cURL Commands

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "password": "password123"
  }'
```

### Get All Students (with token)
```bash
curl -X GET http://localhost:5000/api/students \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Mark Attendance
```bash
curl -X POST http://localhost:5000/api/attendance \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "studentId": "ObjectId",
    "classSection": "CS101",
    "subject": "Mathematics",
    "status": "present",
    "detectionMethod": "manual"
  }'
```

### Get Class Report
```bash
curl -X GET "http://localhost:5000/api/reports/class/CS101?month=1&year=2024" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Rate Limiting

Currently not implemented. Can be added with `express-rate-limit` package.

## Pagination

Currently not implemented. Can be added to list endpoints.

## Filtering & Sorting

Use query parameters for filtering. Sorting can be added as needed.

---

**Last Updated**: 2024
**API Version**: 1.0
