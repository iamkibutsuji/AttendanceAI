const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true
    },
    classSection: {
      type: String,
      required: true
    },
    subject: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      required: true,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'late'],
      default: 'present'
    },
    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    faceMatchConfidence: {
      type: Number,
      default: 0
    },
    detectionMethod: {
      type: String,
      enum: ['face-detection', 'manual', 'batch-upload'],
      default: 'face-detection'
    }
  },
  {
    timestamps: true
  }
);

// Compound index for unique attendance per student per day
attendanceSchema.index({ studentId: 1, date: 1, subject: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
