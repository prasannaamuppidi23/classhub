const mongoose = require('mongoose');
const Timetable = require('./models/Timetable');
const User = require('./models/User');

mongoose.connect('mongodb://127.0.0.1:27017/classhub').then(async () => {
  await User.updateMany({ role: 'student', section: { $exists: false } }, { $set: { section: 'CSE-A', year: 3 } });
  await Timetable.deleteMany({});
  const entries = [
    { section: 'CSE-A', day: 'Monday', timeSlot: '09:00 AM - 10:00 AM', subject: 'Data Structures', professor: 'Dr. Smith', venue: 'Room 301', isOnline: false, coordinatorId: new mongoose.Types.ObjectId() },
    { section: 'CSE-A', day: 'Monday', timeSlot: '10:00 AM - 11:00 AM', subject: 'Computer Networks', professor: 'Prof. Johnson', venue: 'Room 302', isOnline: false, coordinatorId: new mongoose.Types.ObjectId() },
    { section: 'CSE-A', day: 'Tuesday', timeSlot: '11:15 AM - 12:15 PM', subject: 'Operating Systems', professor: 'Dr. Alan', venue: 'Lab 1', isOnline: true, onlineLink: 'https://meet.google.com/abc', coordinatorId: new mongoose.Types.ObjectId() }
  ];
  await Timetable.insertMany(entries);
  console.log('Data seeded successfully!');
  process.exit(0);
}).catch(console.error);
