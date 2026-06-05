const express = require('express');
const studentController = require('../controllers/studentController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, studentController.getAllStudents);
router.get('/search', authMiddleware, studentController.searchStudent);
router.get('/:id', authMiddleware, studentController.getStudentById);
router.put('/:id', authMiddleware, roleMiddleware('admin', 'teacher'), studentController.updateStudent);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), studentController.deleteStudent);
router.post('/:id/face', authMiddleware, roleMiddleware('admin', 'teacher'), studentController.storeFaceDescriptor);

module.exports = router;
