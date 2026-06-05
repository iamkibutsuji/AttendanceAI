# Backend README

## Overview
Express.js + MongoDB backend for the AI Face Detection Attendance System.

## Tech Stack
- Node.js 14+
- Express.js 4.18.2
- MongoDB 5+
- Mongoose 7.0+
- JWT (jsonwebtoken) for authentication
- bcryptjs for password hashing
- Multer for file uploads
- CORS for cross-origin requests

## Project Structure

```
backend/
├── models/                 # Mongoose schemas
│   ├── User.js            # User authentication
│   ├── Student.js         # Student information
│   ├── Attendance.js      # Attendance records
│   ├── Class.js           # Class information
│   └── Report.js          # Report data
├── controllers/           # Business logic
│   ├── authController.js
│   ├── studentController.js
│   ├── attendanceController.js
│   ├── faceDetectionController.js
│   └── reportController.js
├── routes/               # API routes
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   ├── attendanceRoutes.js
│   ├── faceDetectionRoutes.js
│   └── reportRoutes.js
├── middleware/          # Custom middleware
│   └── auth.js          # JWT & role-based auth
├── utils/              # Helper functions
│   ├── tokenUtils.js   # JWT token generation
│   └── multerConfig.js # File upload config
├── server.js           # Express app setup
├── seedDatabase.js     # Demo data seeding
├── .env               # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Installation

```bash
# Install dependencies
npm install

# Create .env file with your config
echo "MONGO_URI=mongodb://localhost:27017/attendance-ai" > .env
echo "JWT_SECRET=your_secret_key_123456789" >> .env
echo "PORT=5000" >> .env
echo "NODE_ENV=development" >> .env

# Start development server with auto-reload
npm run dev

# Or start production server
npm start
```

## Environment Variables

```env
# MongoDB Connection String
MONGO_URI=mongodb://localhost:27017/attendance-ai
# or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/attendance-ai

# JWT Secret Key (use a strong random string)
JWT_SECRET=your_very_secret_and_long_key_here

# Server Port
PORT=5000

# Environment
NODE_ENV=development
```

## Database Setup

### Local MongoDB

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
```bash
# Download from https://www.mongodb.com/try/download/community
# Run installer
# MongoDB service should auto-start
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongod
```

### Or Use MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update MONGO_URI in .env

## Seed Database

To populate with demo data:

```bash
npm run seed
```

This creates:
- 1 Admin user
- 1 Teacher
- 5 Students
- 1 Class entry

Demo credentials:
```
Admin: admin@test.com / password123
Teacher: teacher@test.com / password123
Students: student1-5@test.com / password123
```

## API Endpoints

See [API_DOCUMENTATION.md](../API_DOCUMENTATION.md) for complete endpoint reference.

### Main Routes:
- `/api/auth` - Authentication (login, register, profile)
- `/api/students` - Student management
- `/api/attendance` - Attendance marking and retrieval
- `/api/face-detection` - Face detection operations
- `/api/reports` - Report generation

## Authentication (JWT)

1. User registers/logs in
2. Server generates JWT token
3. Token stored in frontend localStorage
4. Token sent in Authorization header for protected routes
5. Server verifies token and grants access

Token Expiry: 7 days

## Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'admin' | 'teacher' | 'student',
  phone: String,
  profileImage: String,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Student
```javascript
{
  userId: ObjectId (ref: User),
  rollNumber: String (unique),
  classSection: String,
  department: String,
  semester: Number,
  parentPhone: String,
  faceDescriptor: [Number], // 128-dimensional array
  faceImageUrl: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance
```javascript
{
  studentId: ObjectId (ref: Student),
  classSection: String,
  subject: String,
  date: Date,
  status: 'present' | 'absent' | 'late',
  markedBy: ObjectId (ref: User),
  faceMatchConfidence: Number,
  detectionMethod: 'face-detection' | 'manual' | 'batch-upload',
  createdAt: Date,
  updatedAt: Date
}
```

### Class
```javascript
{
  name: String,
  department: String,
  semester: Number,
  teacher: ObjectId (ref: User),
  subjects: [String],
  studentCount: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Report
```javascript
{
  studentId: ObjectId (ref: Student),
  classSection: String,
  totalClasses: Number,
  presentCount: Number,
  absentCount: Number,
  lateCount: Number,
  attendancePercentage: Number,
  month: String,
  year: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Middleware

### Authentication Middleware
```javascript
authMiddleware - Verifies JWT token and attaches user to request
```

### Role Middleware
```javascript
roleMiddleware('admin', 'teacher') - Restricts access by role
```

## Face Detection Algorithm

The system uses simple Euclidean distance to match face descriptors:

```javascript
distance = sqrt(sum((desc1[i] - desc2[i])^2))
confidence = 1 / (1 + distance)
```

Threshold: confidence > 0.6 for positive match

For production, integrate advanced libraries:
- face-api.js
- face-recognition.js
- TensorFlow.js with face detection models

## Error Handling

All endpoints return consistent error format:
```json
{
  "message": "Error description"
}
```

HTTP Status Codes:
- 200/201 - Success
- 400 - Bad Request
- 401 - Unauthorized
- 403 - Forbidden
- 404 - Not Found
- 500 - Server Error

## File Uploads

Handled by Multer middleware:
- Location: `/uploads` directory
- Formats: JPEG, PNG
- Max size: 5MB
- Auto-generated filenames with timestamps

## CORS Configuration

Enabled for all routes by default:
```javascript
app.use(cors());
```

Can be restricted to specific origins if needed.

## Performance Tips

1. **Database Indexing**
   - Fields already indexed: `email`, `rollNumber`, `date`
   - Add more as needed for frequently queried fields

2. **Query Optimization**
   - Use `populate()` to join related documents
   - Use `.select()` to only fetch needed fields
   - Paginate large result sets

3. **Caching**
   - Implement Redis for session storage
   - Cache frequently accessed data

4. **Rate Limiting**
   - Add with `express-rate-limit` package
   - Prevents abuse and DDoS attacks

## Logging

Currently using console.log. For production, use:
- Winston
- Morgan
- Bunyan

## Security Best Practices

✅ Implemented:
- Password hashing with bcrypt (10 salt rounds)
- JWT for stateless authentication
- Role-based access control
- Protected sensitive endpoints
- Environment variables for secrets
- CORS configuration

⚠️ To Add:
- Rate limiting
- Input validation/sanitization (use express-validator)
- SQL injection prevention (already safe with Mongoose)
- XSS protection headers
- HTTPS enforcement

## Testing

Currently no test files. Add tests with:

```bash
npm install --save-dev jest supertest
```

Example test structure:
```javascript
describe('GET /api/students', () => {
  it('should return all students', async () => {
    // test code
  });
});
```

## Deployment

### Heroku
```bash
# Add Procfile:
# web: node server.js

git push heroku main
```

### AWS/DigitalOcean/Linode
```bash
# SSH into server
ssh user@server

# Clone repo, install deps, start with PM2
npm install -g pm2
pm2 start server.js --name "attendance-api"
pm2 startup
pm2 save
```

### Docker
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## Monitoring & Logs

Set up monitoring for:
- Server uptime
- Database connectivity
- API response times
- Error rates
- Resource usage (CPU, RAM)

Tools:
- PM2+ (PM2 Plus)
- New Relic
- DataDog
- Sentry (error tracking)

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
Solution: Start MongoDB service or check MONGO_URI

### Port Already in Use
```bash
lsof -ti:5000 | xargs kill -9
# Change PORT in .env
```

### JWT Errors
- Token expired: User must re-login
- Invalid token: Check secret key matches
- Token missing: Add to Authorization header

### CORS Errors
Already configured. If still issues:
- Check frontend URL
- Verify proxy settings
- Check authentication headers

## Dependencies

### Production
- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT auth
- dotenv - Environment variables
- cors - CORS middleware
- multer - File uploads

### Development
- nodemon - Auto-reload on file changes

### Optional
- face-api.js - Advanced face detection
- express-validator - Input validation
- express-rate-limit - Rate limiting
- redis - Caching
- helmet - Security headers

## Contributing

1. Follow existing code style
2. Add error handling
3. Update documentation
4. Test endpoints with Postman/curl
5. Keep logic in controllers, not routes

## License

MIT License

## Support & Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [JWT Guide](https://jwt.io/introduction)
- [bcryptjs NPM](https://www.npmjs.com/package/bcryptjs)
