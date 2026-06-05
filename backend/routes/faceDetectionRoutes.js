const express = require('express');
const faceDetectionController = require('../controllers/faceDetectionController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/detect', authMiddleware, roleMiddleware('admin', 'teacher'), faceDetectionController.detectAndMarkAttendance);
router.post('/enroll', authMiddleware, roleMiddleware('admin', 'teacher'), faceDetectionController.enrollFace);
router.post('/batch-detect', authMiddleware, roleMiddleware('admin', 'teacher'), faceDetectionController.batchFaceDetection);
router.get('/status', authMiddleware, roleMiddleware('admin', 'teacher'), faceDetectionController.getFaceEnrollmentStatus);

module.exports = router;
