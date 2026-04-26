const express = require('express');
const router = express.Router();
const { createSchedule, getSchedules, updateScheduleStatus } = require('../controllers/scheduleController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, createSchedule);
router.get('/', protect, getSchedules); // Protect so only logged in users (or admin) can see. In real app, filter for user or check admin.
router.put('/:id/status', protect, admin, updateScheduleStatus);

module.exports = router;
