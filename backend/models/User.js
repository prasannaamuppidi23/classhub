const mongoose = require('mongoose');

// Fixed list of available sections
const SECTIONS = [
  'CSE-A', 'CSE-B', 'CSE-C',
  'ECE-A', 'ECE-B',
  'EEE-A', 'EEE-B',
  'MECH-A', 'MECH-B',
  'CIVIL-A',
  'IT-A', 'IT-B'
];

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'coordinator'],
    default: 'student'
  },
  studentId: {
    type: String,
    sparse: true,
    unique: true
  },
  section: {
    type: String,
    enum: SECTIONS,
    // Required only for students — enforced at route level
  },
  year: {
    type: Number,
    enum: [1, 2, 3, 4]
  },
  // Subscribed push notification subscription object
  pushSubscription: {
    type: Object,
    default: null
  }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;
module.exports.SECTIONS = SECTIONS;
