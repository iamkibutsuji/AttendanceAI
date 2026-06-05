const express = require('express');
const reportController = require('../controllers/reportController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/student/:studentId', authMiddleware, reportController.getStudentReport);
router.get('/class/:classSection', authMiddleware, roleMiddleware('admin', 'teacher'), reportController.getClassReport);
router.get('/export', authMiddleware, roleMiddleware('admin', 'teacher'), reportController.exportAttendanceData);
router.get('/stats/overall', authMiddleware, reportController.getOverallStats);

module.exports = router;
