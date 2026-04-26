const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  address: { type: String, required: true },
  wasteType: { type: String, required: true },
  status: { type: String, enum: ['scheduled', 'collected', 'missed'], default: 'scheduled' },
  instructions: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Schedule', scheduleSchema);
