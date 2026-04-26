const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { createReport, getReports, updateReportStatus } = require('../controllers/reportController');
const { protect, admin } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

router.post('/', protect, upload.single('image'), createReport);
router.get('/', getReports); // Public or protect depending on needs
router.put('/:id/status', protect, admin, updateReportStatus);

module.exports = router;
