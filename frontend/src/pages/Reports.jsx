import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { reportAPI } from '../utils/api';

const Reports = () => {
  const [reportType, setReportType] = useState('class');
  const [classSection, setClassSection] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateReport = async () => {
    if (!classSection) {
      alert('Please enter class section');
      return;
    }

    setLoading(true);
    try {
      if (reportType === 'class') {
        const response = await reportAPI.getClassReport(classSection, { month, year });
        setReportData(response.data);
      }
    } catch (error) {
      alert('Error generating report: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = async () => {
    try {
      const response = await reportAPI.exportAttendanceData({ classSection, month, year });
      // Create blob from response
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `attendance_${classSection}_${month}_${year}.csv`);
      document.body.appendChild(link);
      link.click();
      link.parentChild.removeChild(link);
    } catch (error) {
      alert('Error exporting report: ' + error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Attendance Reports</h1>

          {/* Filter Section */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Generate Report</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Report Type</label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                >
                  <option value="class">Class Report</option>
                  <option value="student">Student Report</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Class Section</label>
                <input
                  type="text"
                  value={classSection}
                  onChange={(e) => setClassSection(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  placeholder="e.g., CS101"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Month</label>
                <select
                  value={month}
                  onChange={(e) => setMonth(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Year</label>
                <select
                  value={year}
                  onChange={(e) => setYear(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                >
                  {[2023, 2024, 2025, 2026].map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={generateReport}
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
                >
                  {loading ? 'Loading...' : 'Generate'}
                </button>
              </div>
            </div>
          </div>

          {/* Report Data */}
          {reportData ? (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-6 border-b flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{reportData.classSection}</h2>
                  <p className="text-gray-600">{reportData.month}/{reportData.year}</p>
                </div>
                <button
                  onClick={exportReport}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                >
                  Export CSV
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Roll Number</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Present</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Absent</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Late</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Total</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(reportData.reportByStudent).map(([rollNumber, data]) => (
                      <tr key={rollNumber} className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-semibold text-gray-800">{rollNumber}</td>
                        <td className="px-6 py-4 text-center text-sm text-green-600">{data.present}</td>
                        <td className="px-6 py-4 text-center text-sm text-red-600">{data.absent}</td>
                        <td className="px-6 py-4 text-center text-sm text-yellow-600">{data.late}</td>
                        <td className="px-6 py-4 text-center text-sm text-gray-800">{data.total}</td>
                        <td className="px-6 py-4 text-center text-sm font-semibold">
                          <span className={data.percentage >= 75 ? 'text-green-600' : 'text-red-600'}>
                            {data.percentage}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <p className="text-gray-600 text-lg">Generate a report to view attendance data</p>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default Reports;
