const mongoose = require('mongoose');
const { SECTIONS } = require('./User');

const timetableSchema = new mongoose.Schema({
  section: {
    type: String,
    enum: SECTIONS,
    required: true
  },
  day: {
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    required: true
  },
  timeSlot: {
    type: String, // e.g., "09:00 AM - 10:00 AM"
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  professor: {
    type: String,
    default: 'TBA'
  },
  venue: {
    type: String,
    required: true
  },
  coordinatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isOnline: {
    type: Boolean,
    default: false
  },
  onlineLink: {
    type: String, // Zoom/Meet link if online
  }
}, { timestamps: true });

// Index for fast section + day lookups
timetableSchema.index({ section: 1, day: 1 });

module.exports = mongoose.model('Timetable', timetableSchema);
