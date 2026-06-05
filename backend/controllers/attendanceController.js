const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const Report = require('../models/Report');

// Mark attendance
exports.markAttendance = async (req, res) => {
  try {
    const { studentId, classSection, subject, status, detectionMethod, faceMatchConfidence } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Check if attendance already marked today
    const existingAttendance = await Attendance.findOne({
      studentId,
      subject,
      date: { $gte: today, $lt: tomorrow }
    });

    if (existingAttendance) {
      return res.status(400).json({ message: 'Attendance already marked for today' });
    }

    const attendance = new Attendance({
      studentId,
      classSection,
      subject,
      status,
      markedBy: req.user.id,
      faceMatchConfidence,
      detectionMethod
    });

    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get attendance by student
exports.getAttendanceByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { startDate, endDate, subject } = req.query;

    const filter = { studentId };

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    if (subject) filter.subject = subject;

    const attendance = await Attendance.find(filter)
      .populate('studentId', 'rollNumber')
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get attendance by class
exports.getAttendanceByClass = async (req, res) => {
  try {
    const { classSection } = req.params;
    const { date, subject } = req.query;

    const filter = { classSection };

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      filter.date = { $gte: startDate, $lt: endDate };
    }

    if (subject) filter.subject = subject;

    const attendance = await Attendance.find(filter)
      .populate('studentId', 'rollNumber')
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update attendance
exports.updateAttendance = async (req, res) => {
  try {
    const { status } = req.body;
    
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Bulk attendance upload
exports.bulkMarkAttendance = async (req, res) => {
  try {
    const { attendanceData } = req.body;

    const results = [];
    for (const data of attendanceData) {
      const { studentId, classSection, subject, status } = data;
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const attendance = new Attendance({
        studentId,
        classSection,
        subject,
        status,
        markedBy: req.user.id,
        detectionMethod: 'batch-upload'
      });

      await attendance.save();
      results.push(attendance);
    }

    res.status(201).json({ message: 'Bulk attendance marked', count: results.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get attendance summary (for reports)
exports.getAttendanceSummary = async (req, res) => {
  try {
    const { classSection, month, year } = req.query;

    const startDate = new Date(year, parseInt(month) - 1, 1);
    const endDate = new Date(year, parseInt(month), 0);

    const attendance = await Attendance.find({
      classSection,
      date: { $gte: startDate, $lte: endDate }
    }).populate('studentId', 'rollNumber');

    const summary = {};
    attendance.forEach(record => {
      const rollNumber = record.studentId.rollNumber;
      if (!summary[rollNumber]) {
        summary[rollNumber] = {
          present: 0,
          absent: 0,
          late: 0,
          total: 0
        };
      }
      summary[rollNumber][record.status]++;
      summary[rollNumber].total++;
    });

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
