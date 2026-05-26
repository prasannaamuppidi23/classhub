const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const jwt = require('jsonwebtoken');

// Middleware to authenticate
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Get student's attendance with suggestions
router.get('/my-attendance', auth, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Access denied. Students only.' });
    }

    const attendanceRecords = await Attendance.find({ studentId: req.user.id });
    
    // Process records to include suggestions
    const processedRecords = attendanceRecords.map(record => {
      const recObj = record.toObject();
      recObj.suggestion = record.getSuggestions();
      return recObj;
    });

    res.json(processedRecords);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Coordinator updates attendance for a student (adds total and maybe attended)
router.post('/mark', auth, async (req, res) => {
  try {
    if (req.user.role !== 'coordinator') {
      return res.status(403).json({ message: 'Access denied. Coordinators only.' });
    }

    const { studentId, subject, status } = req.body; // status: 'present' or 'absent'

    let record = await Attendance.findOne({ studentId, subject });

    if (!record) {
      record = new Attendance({
        studentId,
        subject,
        totalClasses: 1,
        attendedClasses: status === 'present' ? 1 : 0
      });
    } else {
      record.totalClasses += 1;
      if (status === 'present') {
        record.attendedClasses += 1;
      }
    }

    await record.save();
    res.json(record);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
