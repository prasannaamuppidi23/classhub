const mongoose = require('mongoose');

const tutoringSchema = new mongoose.Schema({
  topic: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  requesterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['Open', 'Accepted', 'Completed'],
    default: 'Open'
  },
  acceptedById: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  meetingDetails: {
    type: String // To store timings or location agreed upon
  }
}, { timestamps: true });

module.exports = mongoose.model('Tutoring', tutoringSchema);
