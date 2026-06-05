import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../utils/auth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-indigo-600 font-bold">AI</span>
            </div>
            <Link to="/" className="text-xl font-bold">
              Attendance System
            </Link>
          </div>

          <div className="flex items-center gap-8">
            {user ? (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-indigo-400 rounded-full flex items-center justify-center">
                    {user.profileImage ? (
                      <img src={user.profileImage} alt={user.name} className="w-full h-full rounded-full" />
                    ) : (
                      <span className="text-white text-xs font-bold">{user.name.charAt(0)}</span>
                    )}
                  </div>
                  <span className="text-sm">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 rounded-lg text-sm transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-semibold">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
