import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { attendanceAPI } from '../utils/api';
import useAuth from '../utils/auth';

const MyAttendance = () => {
  const { user } = useAuth();
  const [attendanceData, setAttendanceData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchAttendance();
    }
  }, [user]);

  const fetchAttendance = async () => {
    try {
      // This would require the backend to provide student-specific attendance
      const response = await attendanceAPI.getAttendanceByStudent(user.id, {
        startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString(),
        endDate: new Date().toISOString()
      });
      setAttendanceData(response.data);

      // Calculate summary
      const present = response.data.filter(a => a.status === 'present').length;
      const absent = response.data.filter(a => a.status === 'absent').length;
      const late = response.data.filter(a => a.status === 'late').length;
      const total = response.data.length;
      const percentage = total > 0 ? ((present + late) / total * 100).toFixed(2) : 0;

      setSummary({ present, absent, late, total, percentage });
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">My Attendance</h1>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading your attendance data...</p>
            </div>
          ) : (
            <>
              {/* Summary Stats */}
              {summary && (
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm">Total Classes</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{summary.total}</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm">Present</p>
                    <p className="text-3xl font-bold text-green-600 mt-2">{summary.present}</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm">Absent</p>
                    <p className="text-3xl font-bold text-red-600 mt-2">{summary.absent}</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm">Late</p>
                    <p className="text-3xl font-bold text-yellow-600 mt-2">{summary.late}</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <p className="text-gray-600 text-sm">Percentage</p>
                    <p className={`text-3xl font-bold mt-2 ${summary.percentage >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                      {summary.percentage}%
                    </p>
                  </div>
                </div>
              )}

              {/* Attendance Table */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100 border-b">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Subject</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceData.length > 0 ? (
                        attendanceData.map((record) => (
                          <tr key={record._id} className="border-b hover:bg-gray-50">
                            <td className="px-6 py-4 text-sm text-gray-800">
                              {new Date(record.date).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-800">{record.subject}</td>
                            <td className="px-6 py-4 text-sm">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                record.status === 'present' ? 'bg-green-100 text-green-800' :
                                record.status === 'absent' ? 'bg-red-100 text-red-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {record.faceMatchConfidence ? (record.faceMatchConfidence * 100).toFixed(2) + '%' : 'N/A'}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="px-6 py-8 text-center text-gray-600">
                            No attendance records found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
};

export default MyAttendance;
