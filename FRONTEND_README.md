# Frontend README

## Overview
React-based frontend for the AI Face Detection Attendance System using Tailwind CSS for styling.

## Tech Stack
- React 18.2.0
- React Router 6.8.0
- Tailwind CSS 3.2.7
- Axios 1.3.4
- Face-api.js 0.22.2 (optional, for advanced face recognition)

## Project Structure

```
frontend/
├── public/
│   ├── index.html          # Main HTML file
│   └── favicon.ico         # Favicon
├── src/
│   ├── pages/              # Page components
│   │   ├── Login.jsx       # Login page
│   │   ├── Dashboard.jsx   # Main dashboard
│   │   ├── FaceDetection.jsx
│   │   ├── Students.jsx
│   │   ├── Attendance.jsx
│   │   ├── Reports.jsx
│   │   └── MyAttendance.jsx
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx      # Top navigation bar
│   │   ├── Sidebar.jsx     # Side navigation menu
│   │   └── ProtectedRoute.jsx
│   ├── utils/
│   │   ├── api.js          # API client with Axios
│   │   └── auth.js         # Auth hook
│   ├── App.jsx             # Main app component with routes
│   ├── index.js            # React root
│   ├── index.css           # Global Tailwind styles
│   ├── .env                # Environment variables
│   └── .gitignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build

# Run tests
npm test
```

## Environment Variables

Create `.env` file in frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Features

### 1. Authentication
- Login page with email/password
- JWT token storage in localStorage
- Automatic token inclusion in API requests
- Protected routes based on authentication

### 2. Navigation
- Responsive navbar with user menu
- Role-based sidebar with relevant links
- Logout functionality

### 3. Dashboard
- System statistics (students, attendance records, etc.)
- Quick overview cards
- Recent activity timeline
- Role-specific information

### 4. Face Detection
- Real-time webcam capture
- Face detection and student matching
- Batch image upload processing
- Face enrollment status tracking
- Recent detection history

### 5. Student Management
- View all students
- Search by roll number or email
- Add/edit/delete students
- Student profile information

### 6. Attendance
- Manual attendance marking
- Bulk attendance upload
- Class section and subject selection
- Quick statistics

### 7. Reports
- Generate attendance reports by class
- Month/year filtering
- CSV export functionality
- Student-wise attendance breakdown
- Percentage calculations

### 8. Personal Attendance (Student)
- View own attendance records
- Attendance summary for current month
- Status breakdown (present/absent/late)
- Attendance percentage

## Styling with Tailwind CSS

This project uses **100% Tailwind CSS utility classes** - NO custom CSS files.

### Key Utilities Used:
- Flexbox: `flex`, `justify-between`, `items-center`, `gap-4`
- Grid: `grid`, `grid-cols-1`, `md:grid-cols-2`, `lg:grid-cols-4`
- Colors: `text-gray-800`, `bg-indigo-600`, `text-green-600`
- Spacing: `p-6`, `mb-8`, `mt-4`
- Borders: `border`, `rounded-lg`, `shadow`
- Responsive: `sm:`, `md:`, `lg:`, `xl:` breakpoints
- States: `hover:`, `focus:`, `disabled:`, `active:`

### Color Scheme:
- Primary: Indigo (`indigo-600`, `indigo-700`)
- Success: Green (`green-600`, `green-100`)
- Danger: Red (`red-600`, `red-100`)
- Warning: Yellow (`yellow-600`, `yellow-100`)
- Neutral: Gray (`gray-800`, `gray-600`, `gray-100`)

## Component Details

### Navbar Component
- Logo/branding
- User profile display
- Logout button
- Role indicator

### Sidebar Component
- Navigation links based on user role
- Icon indicators for each menu item
- Hover effects
- Active state styling

### ProtectedRoute Component
- Redirects unauthenticated users to login
- Protects routes from unauthorized access
- Handles loading state
- Optional role-based access control

## API Integration

The `api.js` utility provides:
- Axios instance with base configuration
- Request interceptor for JWT token
- Organized API namespaces:
  - `authAPI` - Authentication endpoints
  - `studentAPI` - Student management
  - `attendanceAPI` - Attendance operations
  - `reportAPI` - Report generation
  - `faceDetectionAPI` - Face detection operations

### Usage Example:
```javascript
import { studentAPI } from '../utils/api';

const students = await studentAPI.getAllStudents();
```

## Authentication Hook

The `useAuth()` hook provides:
- Current user object
- Authentication state
- Login/logout methods
- Loading state handling

### Usage Example:
```javascript
import useAuth from '../utils/auth';

const { user, logout, isAuthenticated } = useAuth();
```

## File Upload

Handled through Multer on the backend. Frontend sends FormData:

```javascript
const formData = new FormData();
formData.append('file', file);
await api.post('/endpoint', formData);
```

## Performance Optimization

1. **Code Splitting**: Routes are lazy-loaded (can be enhanced)
2. **Image Optimization**: Use optimized images where possible
3. **Bundle Size**: Tailwind CSS is purged of unused styles in production
4. **API Caching**: Implement caching strategies if needed

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Requires WebRTC for camera features

## Troubleshooting

### Camera Not Working
1. Check browser permissions
2. Verify HTTPS (if required)
3. Check browser console for WebRTC errors
4. Ensure camera is accessible to browser

### API Errors
1. Check REACT_APP_API_URL in .env
2. Ensure backend is running on port 5000
3. Check browser console Network tab
4. Verify token is valid

### Styling Issues
1. Clear browser cache: Ctrl+Shift+Delete
2. Rebuild Tailwind: npm start
3. Check Tailwind config for errors

## Build for Production

```bash
# Create production build
npm run build

# Output will be in 'build/' directory
# Can be deployed to any static hosting service
```

## Deployment Options

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### AWS S3 + CloudFront
```bash
npm run build
# Upload 'build' folder to S3
```

## Testing (Optional)

```bash
npm test
# Runs tests in watch mode
```

## Future Enhancements

- [ ] Image optimization (lazy loading)
- [ ] Progressive Web App (PWA)
- [ ] Offline functionality with IndexedDB
- [ ] Advanced chart visualizations
- [ ] Mobile app with React Native
- [ ] Real-time notifications with WebSockets
- [ ] Video playback for attendance verification

## Contributing

1. Follow existing code style
2. Use Tailwind utility classes only
3. Keep components focused and reusable
4. Add PropTypes or TypeScript for type safety
5. Test before submitting

## License

MIT License - See main README.md

## Support

For issues or questions, check:
1. Main README.md
2. QUICKSTART.md
3. Browser console for errors
4. Backend API Documentation
