const Report = require('../models/Report');
const User = require('../models/User');

exports.createReport = async (req, res) => {
  const { lat, lng, address, description, wasteType } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
  
  try {
    const report = await Report.create({
      user: req.user._id,
      location: { lat, lng, address },
      imageUrl,
      description,
      wasteType
    });
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReports = async (req, res) => {
  try {
    // If admin, return all reports. Otherwise restrict? The prompt says "Admin panel APIs", so admins can see all.
    // For now, let's just return all reports for the heatmap/map purposes.
    const reports = await Report.find().populate('user', 'name email');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateReportStatus = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }
    report.status = req.body.status || report.status;
    
    // Add points to user if resolved
    if (req.body.status === 'resolved' && report.status !== 'resolved') {
      const user = await User.findById(report.user);
      if (user) {
        user.points += 10;
        await user.save();
      }
    }
    
    await report.save();
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
