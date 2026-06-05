import React from 'react';
import {Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FaceDetection from './pages/FaceDetection';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';
import MyAttendance from './pages/MyAttendance';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import useAuth from './utils/auth';

function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="inline-block w-16 h-16 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
            <span className="text-white text-3xl font-bold">AI</span>
          </div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
  <Routes>
    {/* Public Routes */}
    <Route path="/login" element={<Login />} />

    {/* Protected Routes */}
    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/face-detection"
      element={
        <ProtectedRoute>
          <FaceDetection />
        </ProtectedRoute>
      }
    />
    <Route
      path="/students"
      element={
        <ProtectedRoute>
          <Students />
        </ProtectedRoute>
      }
    />
    <Route
      path="/attendance"
      element={
        <ProtectedRoute>
          <Attendance />
        </ProtectedRoute>
      }
    />
    <Route
      path="/reports"
      element={
        <ProtectedRoute>
          <Reports />
        </ProtectedRoute>
      }
    />
    <Route
      path="/my-attendance"
      element={
        <ProtectedRoute>
          <MyAttendance />
        </ProtectedRoute>
      }
    />

    {/* Default Route */}
    <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
);
}

export default App;
