const Student = require('../models/Student');
const Attendance = require('../models/Attendance');

// Simple face detection utility (you'll need to integrate face-api or similar)
// This is a placeholder that demonstrates the structure

exports.detectAndMarkAttendance = async (req, res) => {
  try {
    const { faceDescriptor, classSection, subject } = req.body;

    // Find matching student by face descriptor
    const students = await Student.find();
    
    let bestMatch = null;
    let bestConfidence = 0;
    
    students.forEach(student => {
      if (student.faceDescriptor && student.faceDescriptor.length > 0) {
        // Simple euclidean distance calculation
        const distance = calculateDistance(faceDescriptor, student.faceDescriptor);
        const confidence = 1 / (1 + distance);
        
        if (confidence > bestConfidence && confidence > 0.6) {
          bestConfidence = confidence;
          bestMatch = student;
        }
      }
    });

    if (!bestMatch) {
      return res.status(404).json({ message: 'No matching student found', confidence: bestConfidence });
    }

    // Mark attendance
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingAttendance = await Attendance.findOne({
      studentId: bestMatch._id,
      subject,
      date: { $gte: today, $lt: tomorrow }
    });

    if (existingAttendance) {
      return res.status(400).json({ message: 'Attendance already marked', student: bestMatch });
    }

    const attendance = new Attendance({
      studentId: bestMatch._id,
      classSection,
      subject,
      status: 'present',
      markedBy: req.user.id,
      faceMatchConfidence: bestConfidence,
      detectionMethod: 'face-detection'
    });

    await attendance.save();

    res.json({
      message: 'Attendance marked successfully',
      student: {
        id: bestMatch._id,
        rollNumber: bestMatch.rollNumber
      },
      confidence: bestConfidence,
      attendance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Face enrollment
exports.enrollFace = async (req, res) => {
  try {
    const { studentId, faceDescriptor, faceImage } = req.body;

    const student = await Student.findByIdAndUpdate(
      studentId,
      {
        faceDescriptor,
        faceImageUrl: faceImage
      },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Face enrolled successfully', student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Batch face detection
exports.batchFaceDetection = async (req, res) => {
  try {
    const { detections, classSection, subject } = req.body;

    const results = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    for (const detection of detections) {
      const { faceDescriptor } = detection;
      const students = await Student.find();
      
      let bestMatch = null;
      let bestConfidence = 0;
      
      students.forEach(student => {
        if (student.faceDescriptor && student.faceDescriptor.length > 0) {
          const distance = calculateDistance(faceDescriptor, student.faceDescriptor);
          const confidence = 1 / (1 + distance);
          
          if (confidence > bestConfidence && confidence > 0.6) {
            bestConfidence = confidence;
            bestMatch = student;
          }
        }
      });

      if (bestMatch) {
        const existingAttendance = await Attendance.findOne({
          studentId: bestMatch._id,
          subject,
          date: { $gte: today, $lt: tomorrow }
        });

        if (!existingAttendance) {
          const attendance = new Attendance({
            studentId: bestMatch._id,
            classSection,
            subject,
            status: 'present',
            markedBy: req.user.id,
            faceMatchConfidence: bestConfidence,
            detectionMethod: 'batch-upload'
          });

          await attendance.save();
          results.push({
            student: bestMatch._id,
            rollNumber: bestMatch.rollNumber,
            confidence: bestConfidence,
            marked: true
          });
        }
      }
    }

    res.json({
      message: 'Batch detection completed',
      totalDetections: detections.length,
      marked: results.length,
      results
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper function to calculate euclidean distance
function calculateDistance(descriptor1, descriptor2) {
  if (!descriptor1 || !descriptor2 || descriptor1.length !== descriptor2.length) {
    return Infinity;
  }

  let sum = 0;
  for (let i = 0; i < descriptor1.length; i++) {
    const diff = descriptor1[i] - descriptor2[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

// Get face enrollment status
exports.getFaceEnrollmentStatus = async (req, res) => {
  try {
    const students = await Student.find();
    
    const enrolled = students.filter(s => s.faceDescriptor && s.faceDescriptor.length > 0).length;
    const notEnrolled = students.length - enrolled;

    res.json({
      totalStudents: students.length,
      enrolled,
      notEnrolled,
      enrollmentPercentage: ((enrolled / students.length) * 100).toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
