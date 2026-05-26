const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Attendance = require('./models/Attendance');

dotenv.config();

const SUBJECTS = [
  'Data Structures', 'Operating Systems', 'Computer Networks', 
  'Database Management', 'Software Engineering', 'Machine Learning', 
  'Web Development', 'Compiler Design'
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/classhub');
    console.log('MongoDB Connected for Attendance Seeding');

    // Clear existing attendance data
    await Attendance.deleteMany({});
    console.log('Cleared existing Attendance data');

    // Get all students
    const students = await User.find({ role: 'student' });
    console.log(`Found ${students.length} students`);

    if (students.length === 0) {
      console.log('No students found to seed attendance for. Create some students first.');
      process.exit(0);
    }

    const seedData = [];

    students.forEach(student => {
      // Pick 5 random subjects for each student
      const shuffledSubjects = [...SUBJECTS].sort(() => 0.5 - Math.random());
      const selectedSubjects = shuffledSubjects.slice(0, 5);

      selectedSubjects.forEach(subject => {
        const totalClasses = Math.floor(Math.random() * 20) + 30; // 30 to 50
        
        // Random attendance percentage between 60% and 95%
        const percentage = (Math.random() * 0.35) + 0.60; 
        const attendedClasses = Math.floor(totalClasses * percentage);

        seedData.push({
          studentId: student._id,
          subject,
          totalClasses,
          attendedClasses
        });
      });
    });

    await Attendance.insertMany(seedData);
    console.log(`Successfully inserted ${seedData.length} attendance records for ${students.length} students`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
