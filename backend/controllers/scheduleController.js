const Schedule = require('../models/Schedule');

exports.createSchedule = async (req, res) => {
  const { date, timeSlot, address, wasteType, instructions } = req.body;
  try {
    const schedule = await Schedule.create({
      user: req.user._id,
      date,
      timeSlot,
      address,
      wasteType,
      instructions
    });
    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find().populate('user', 'name email');
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateScheduleStatus = async (req, res) => {
  try {
    const schedule = await Schedule.findById(req.params.id);
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    schedule.status = req.body.status || schedule.status;
    await schedule.save();
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
