import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../utils/auth';

const Sidebar = () => {
  const { user } = useAuth();

  const adminLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/students', label: 'Students', icon: '👥' },
    { to: '/face-detection', label: 'Face Detection', icon: '📷' },
    { to: '/attendance', label: 'Attendance', icon: '📋' },
    { to: '/reports', label: 'Reports', icon: '📈' }
  ];

  const teacherLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/face-detection', label: 'Face Detection', icon: '📷' },
    { to: '/attendance', label: 'Attendance', icon: '📋' },
    { to: '/reports', label: 'Reports', icon: '📈' }
  ];

  const studentLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/face-detection', label: 'Face Detection', icon: '📷' },
    { to: '/my-attendance', label: 'My Attendance', icon: '📋' }
  ];

  let links = [];
  if (user?.role === 'admin') links = adminLinks;
  else if (user?.role === 'teacher') links = teacherLinks;
  else links = studentLinks;

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-8">Menu</h2>
        <nav className="space-y-2">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition"
            >
              <span className="text-lg">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
