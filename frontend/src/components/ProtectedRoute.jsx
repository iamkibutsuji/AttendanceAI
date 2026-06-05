import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../utils/auth';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user?.role !== requiredRole && requiredRole !== user?.role) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRoute;
