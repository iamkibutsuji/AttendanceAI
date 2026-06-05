import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { authAPI } from '../utils/api';
import useAuth from '../utils/auth';

const Login = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Use email for authentication
    const loginEmail = email || username;
    
    try {
      const response = await authAPI.login({ email: loginEmail, password });
      login(response.data.user, response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-block w-16 h-16 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
              <span className="text-white text-3xl font-bold">AI</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Attendance System</h1>
            <p className="text-gray-600 mt-2">Face Detection Based Attendance</p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Username or Email</label>
              <input
                type="text"
                value={username || email}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setEmail(e.target.value);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                placeholder="admin@test.com or teacher@test.com"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-3 font-semibold">📋 Demo Credentials:</p>
            <div className="space-y-2">
              <div className="text-xs bg-white p-2 rounded border border-blue-200">
                <p className="font-semibold text-gray-800">Admin Account</p>
                <p className="text-gray-600">📧 admin@test.com</p>
                <p className="text-gray-600">🔑 password123</p>
              </div>
              <div className="text-xs bg-white p-2 rounded border border-blue-200">
                <p className="font-semibold text-gray-800">Teacher Account</p>
                <p className="text-gray-600">📧 teacher@test.com</p>
                <p className="text-gray-600">🔑 password123</p>
              </div>
              <div className="text-xs bg-white p-2 rounded border border-blue-200">
                <p className="font-semibold text-gray-800">Student Accounts</p>
                <p className="text-gray-600">📧 student1@test.com to student5@test.com</p>
                <p className="text-gray-600">🔑 password123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
