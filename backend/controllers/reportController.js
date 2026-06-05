const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// Get student attendance report
exports.getStudentReport = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { month, year } = req.query;

    const startDate = new Date(year, parseInt(month) - 1, 1);
    const endDate = new Date(year, parseInt(month), 0);

    const attendance = await Attendance.find({
      studentId,
      date: { $gte: startDate, $lte: endDate }
    });

    const totalClasses = attendance.length;
    const presentCount = attendance.filter(a => a.status === 'present').length;
    const absentCount = attendance.filter(a => a.status === 'absent').length;
    const lateCount = attendance.filter(a => a.status === 'late').length;
    const attendancePercentage = totalClasses > 0 ? ((presentCount + lateCount) / totalClasses) * 100 : 0;

    res.json({
      studentId,
      month,
      year,
      totalClasses,
      presentCount,
      absentCount,
      lateCount,
      attendancePercentage: attendancePercentage.toFixed(2),
      details: attendance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get class attendance report
exports.getClassReport = async (req, res) => {
  try {
    const { classSection } = req.params;
    const { month, year } = req.query;

    const startDate = new Date(year, parseInt(month) - 1, 1);
    const endDate = new Date(year, parseInt(month), 0);

    const attendance = await Attendance.find({
      classSection,
      date: { $gte: startDate, $lte: endDate }
    }).populate('studentId', 'rollNumber');

    const reportByStudent = {};
    attendance.forEach(record => {
      const rollNumber = record.studentId.rollNumber;
      if (!reportByStudent[rollNumber]) {
        reportByStudent[rollNumber] = {
          present: 0,
          absent: 0,
          late: 0,
          total: 0,
          percentage: 0
        };
      }
      reportByStudent[rollNumber][record.status]++;
      reportByStudent[rollNumber].total++;
      reportByStudent[rollNumber].percentage = (
        ((reportByStudent[rollNumber].present + reportByStudent[rollNumber].late) /
          reportByStudent[rollNumber].total) *
        100
      ).toFixed(2);
    });

    res.json({
      classSection,
      month,
      year,
      reportByStudent,
      totalStudents: Object.keys(reportByStudent).length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Export attendance data as CSV
exports.exportAttendanceData = async (req, res) => {
  try {
    const { classSection, month, year } = req.query;

    const startDate = new Date(year, parseInt(month) - 1, 1);
    const endDate = new Date(year, parseInt(month), 0);

    const attendance = await Attendance.find({
      classSection,
      date: { $gte: startDate, $lte: endDate }
    }).populate('studentId', 'rollNumber');

    const csvRows = ['Roll Number,Date,Status,Subject'];
    attendance.forEach(record => {
      csvRows.push(
        `${record.studentId.rollNumber},${record.date.toISOString().split('T')[0]},${record.status},${record.subject}`
      );
    });

    const csv = csvRows.join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=attendance.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get overall statistics
exports.getOverallStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalAttendanceRecords = await Attendance.countDocuments();
    
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    const thisMonthAttendance = await Attendance.find({
      date: { $gte: lastMonth }
    });

    const averageAttendance = thisMonthAttendance.length > 0
      ? (thisMonthAttendance.filter(a => a.status === 'present').length / thisMonthAttendance.length * 100).toFixed(2)
      : 0;

    res.json({
      totalStudents,
      totalAttendanceRecords,
      averageAttendanceThisMonth: averageAttendance,
      totalAttendanceRecordsThisMonth: thisMonthAttendance.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
