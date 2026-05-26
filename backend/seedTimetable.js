const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Timetable = require('./models/Timetable');

dotenv.config();

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:15 AM - 12:15 PM',
  '12:15 PM - 01:15 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM'
];

const SUBJECTS = [
  'Data Structures', 'Operating Systems', 'Computer Networks', 
  'Database Management', 'Software Engineering', 'Machine Learning', 
  'Web Development', 'Compiler Design'
];

const PROFESSORS = [
  'Dr. Smith', 'Prof. Johnson', 'Dr. Williams', 'Prof. Brown', 
  'Dr. Jones', 'Prof. Garcia', 'Dr. Miller', 'Prof. Davis'
];

const VENUES = ['Room 101', 'Room 102', 'Room 201', 'Room 202', 'Lab 1', 'Lab 2', 'Online'];

const SECTIONS = [
  'CSE-A', 'CSE-B', 'CSE-C',
  'ECE-A', 'ECE-B',
  'EEE-A', 'EEE-B',
  'MECH-A', 'MECH-B',
  'CIVIL-A',
  'IT-A', 'IT-B'
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/classhub');
    console.log('MongoDB Connected for Seeding');

    // Clear existing data for all sections
    await Timetable.deleteMany({});
    console.log('Cleared existing Timetable data for all sections');

    const seedData = [];

    SECTIONS.forEach(section => {
      DAYS.forEach(day => {
        TIME_SLOTS.forEach(timeSlot => {
          // Randomly skip some slots to make it realistic (e.g., free periods)
          if (Math.random() > 0.8) return;

          const subject = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
          const professor = PROFESSORS[Math.floor(Math.random() * PROFESSORS.length)];
          const venue = VENUES[Math.floor(Math.random() * VENUES.length)];
          const isOnline = venue === 'Online';

          seedData.push({
            section,
            day,
            timeSlot,
            subject,
            professor,
            venue,
            isOnline
          });
        });
      });
    });

    await Timetable.insertMany(seedData);
    console.log(`Successfully inserted ${seedData.length} timetable entries across ${SECTIONS.length} sections`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
