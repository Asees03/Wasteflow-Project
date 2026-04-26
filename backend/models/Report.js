const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String, required: true }
  },
  imageUrl: { type: String }, // Path to uploaded image
  status: { type: String, enum: ['pending', 'in-progress', 'resolved'], default: 'pending' },
  description: { type: String },
  wasteType: { type: String, enum: ['general', 'recyclable', 'hazardous', 'bulk'], default: 'general' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);
