const mongoose = require('mongoose');

const coachSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  sport: { type: String, required: true, trim: true },
  bio: { type: String, default: '', trim: true },
  imageUrl: { type: String, default: '' },
  contactUrl: { type: String, default: '' },
  videoUrl: { type: String, default: '' },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Coach', coachSchema);
