const Student = require('../models/Student');
const User = require('../models/User');

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const { classSection, semester } = req.query;
    const filter = {};

    if (classSection) filter.classSection = classSection;
    if (semester) filter.semester = semester;

    const students = await Student.find(filter).populate('userId', 'name email phone');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get student by ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('userId', 'name email phone');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update student info
exports.updateStudent = async (req, res) => {
  try {
    const { classSection, department, semester, parentPhone, faceImageUrl } = req.body;
    
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { classSection, department, semester, parentPhone, faceImageUrl },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    await Student.findByIdAndDelete(req.params.id);
    await User.findByIdAndDelete(student.userId);

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Store face descriptor
exports.storeFaceDescriptor = async (req, res) => {
  try {
    const { faceDescriptor, faceImageUrl } = req.body;
    
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { faceDescriptor, faceImageUrl },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Face descriptor stored', student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search student by roll number
exports.searchStudent = async (req, res) => {
  try {
    const { rollNumber, email } = req.query;
    const query = {};

    if (rollNumber) query.rollNumber = { $regex: rollNumber, $options: 'i' };
    if (email) query.email = { $regex: email, $options: 'i' };

    const students = await Student.find(query).populate('userId', 'name email phone');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
