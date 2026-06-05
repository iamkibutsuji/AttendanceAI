import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { attendanceAPI, studentAPI } from '../utils/api';
import useAuth from '../utils/auth';

const Attendance = () => {
  const { user } = useAuth();
  const [attending, setAttending] = useState('');
  const [subject, setSubject] = useState('');
  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentAPI.getAllStudents();
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleToggleStudent = (studentId) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter(id => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };

  const markAttendanceForAll = async () => {
    if (!attending || !subject) {
      alert('Please fill in class section and subject');
      return;
    }

    if (selectedStudents.length === 0) {
      alert('Please select at least one student');
      return;
    }

    setLoading(true);
    try {
      const attendanceData = selectedStudents.map(studentId => ({
        studentId,
        classSection: attending,
        subject,
        status: 'present',
        detectionMethod: 'manual'
      }));

      await attendanceAPI.bulkMarkAttendance({ attendanceData });
      alert('Attendance marked successfully');
      setSelectedStudents([]);
      setAttending('');
      setSubject('');
    } catch (error) {
      alert('Error marking attendance: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendanceData = async () => {
    if (!attending) {
      alert('Please enter class section');
      return;
    }
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await attendanceAPI.getAttendanceByClass(attending, { date: today });
      setAttendanceData(response.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Attendance Management</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Mark Attendance */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow p-6 mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Mark Attendance</h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Class Section</label>
                    <input
                      type="text"
                      value={attending}
                      onChange={(e) => setAttending(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      placeholder="e.g., CS101"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      placeholder="e.g., Mathematics"
                    />
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Students</h3>
                <div className="max-h-96 overflow-y-auto mb-4">
                  <div className="space-y-2">
                    {students.map((student) => (
                      <div key={student._id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={selectedStudents.includes(student._id)}
                          onChange={() => handleToggleStudent(student._id)}
                          className="w-4 h-4 rounded"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{student.userId?.name}</p>
                          <p className="text-sm text-gray-600">{student.rollNumber}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={markAttendanceForAll}
                    disabled={loading}
                    className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
                  >
                    {loading ? 'Marking...' : 'Mark as Present'}
                  </button>
                  <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg transition">
                    Mark as Absent
                  </button>
                </div>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Students</span>
                    <span className="font-bold text-gray-800">{students.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Selected</span>
                    <span className="font-bold text-indigo-600">{selectedStudents.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Remaining</span>
                    <span className="font-bold text-gray-800">{students.length - selectedStudents.length}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">View Attendance</h3>
                <button
                  onClick={fetchAttendanceData}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition mb-4"
                >
                  Fetch Today's Record
                </button>
                {attendanceData.length > 0 && (
                  <div className="text-sm">
                    <p className="text-gray-700 font-semibold mb-2">Today's Attendance:</p>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {attendanceData.map((record, idx) => (
                        <div key={idx} className="p-1 bg-green-50 rounded text-green-700 text-xs">
                          ✓ {record.studentId?.rollNumber}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Attendance;
