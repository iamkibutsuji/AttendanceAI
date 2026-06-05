import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data)
};

export const studentAPI = {
  getAllStudents: (params) => api.get('/students', { params }),
  getStudentById: (id) => api.get(`/students/${id}`),
  updateStudent: (id, data) => api.put(`/students/${id}`, data),
  deleteStudent: (id) => api.delete(`/students/${id}`),
  storeFaceDescriptor: (id, data) => api.post(`/students/${id}/face`, data),
  searchStudent: (params) => api.get('/students/search', { params })
};

export const attendanceAPI = {
  markAttendance: (data) => api.post('/attendance', data),
  bulkMarkAttendance: (data) => api.post('/attendance/bulk', data),
  getAttendanceByStudent: (studentId, params) => api.get(`/attendance/student/${studentId}`, { params }),
  getAttendanceByClass: (classSection, params) => api.get(`/attendance/class/${classSection}`, { params }),
  updateAttendance: (id, data) => api.put(`/attendance/${id}`, data),
  getAttendanceSummary: (params) => api.get('/attendance/summary/stats', { params })
};

export const reportAPI = {
  getStudentReport: (studentId, params) => api.get(`/reports/student/${studentId}`, { params }),
  getClassReport: (classSection, params) => api.get(`/reports/class/${classSection}`, { params }),
  exportAttendanceData: (params) => api.get('/reports/export', { params }),
  getOverallStats: () => api.get('/reports/stats/overall')
};

export const faceDetectionAPI = {
  detectAndMarkAttendance: (data) => api.post('/face-detection/detect', data),
  enrollFace: (data) => api.post('/face-detection/enroll', data),
  batchFaceDetection: (data) => api.post('/face-detection/batch-detect', data),
  getFaceEnrollmentStatus: () => api.get('/face-detection/status')
};

export default api;
