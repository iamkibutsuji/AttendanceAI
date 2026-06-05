const express = require('express');
const attendanceController = require('../controllers/attendanceController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware('admin', 'teacher'), attendanceController.markAttendance);
router.post('/bulk', authMiddleware, roleMiddleware('admin', 'teacher'), attendanceController.bulkMarkAttendance);
router.get('/student/:studentId', authMiddleware, attendanceController.getAttendanceByStudent);
router.get('/class/:classSection', authMiddleware, attendanceController.getAttendanceByClass);
router.get('/summary/stats', authMiddleware, attendanceController.getAttendanceSummary);
router.put('/:id', authMiddleware, roleMiddleware('admin', 'teacher'), attendanceController.updateAttendance);

module.exports = router;
