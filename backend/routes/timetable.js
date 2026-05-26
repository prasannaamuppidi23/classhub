const express = require('express');
const router = express.Router();
const Timetable = require('../models/Timetable');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// ── Auth middleware (any logged-in user) ──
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

// ── Coordinator-only middleware ──
const isCoordinator = (req, res, next) => {
  if (req.user.role !== 'coordinator') {
    return res.status(403).json({ message: 'Access denied. Coordinators only.' });
  }
  next();
};

// ─────────────────────────────────────────────
// GET /api/timetable
// Returns all entries. Optionally filter by ?section=CSE-A
// ─────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.section) filter.section = req.query.section;

    const timetable = await Timetable.find(filter).sort({ day: 1, timeSlot: 1 });
    res.json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// GET /api/timetable/sections
// Returns distinct sections that have timetable entries
// ─────────────────────────────────────────────
router.get('/sections', async (req, res) => {
  try {
    const sections = await Timetable.distinct('section');
    res.json(sections.sort());
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// GET /api/timetable/my-section
// Students: returns timetable for their section
// ─────────────────────────────────────────────
router.get('/my-section', auth, async (req, res) => {
  try {
    // Get the full user to read their section
    const user = await User.findById(req.user.id);
    if (!user || !user.section) {
      return res.status(400).json({ message: 'No section assigned to your account' });
    }

    const filter = { section: user.section };
    if (req.query.day) filter.day = req.query.day;

    const timetable = await Timetable.find(filter).sort({ day: 1, timeSlot: 1 });
    res.json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// GET /api/timetable/teaching
// Coordinators: returns classes they are assigned to teach
// ─────────────────────────────────────────────
router.get('/teaching', auth, async (req, res) => {
  try {
    const filter = { coordinatorId: req.user.id };
    if (req.query.day) filter.day = req.query.day;

    const timetable = await Timetable.find(filter).sort({ day: 1, timeSlot: 1 });
    res.json(timetable);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// GET /api/timetable/today
// Today's classes. Supports ?section= for students
// ─────────────────────────────────────────────
router.get('/today', auth, async (req, res) => {
  try {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];

    let filter = { day: today };

    // If student, auto-filter by their section
    if (req.user.role === 'student') {
      const user = await User.findById(req.user.id);
      if (user && user.section) {
        filter.section = user.section;
      }
    } else if (req.user.role === 'coordinator') {
      // Coordinator sees their own teaching schedule for today
      filter.coordinatorId = req.user.id;
    }

    // Allow explicit section override via query
    if (req.query.section) filter.section = req.query.section;

    const todayClasses = await Timetable.find(filter).sort({ timeSlot: 1 });
    res.json(todayClasses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// POST /api/timetable
// Coordinator only: create a new timetable entry
// ─────────────────────────────────────────────
router.post('/', auth, isCoordinator, async (req, res) => {
  try {
    const { section, day, timeSlot, subject, professor, venue, isOnline, onlineLink } = req.body;

    if (!section) return res.status(400).json({ message: 'Section is required' });

    const newEntry = new Timetable({
      section,
      day,
      timeSlot,
      subject,
      professor: professor || 'TBA',
      venue,
      coordinatorId: req.user.id,
      isOnline: isOnline || false,
      onlineLink
    });
    
    const entry = await newEntry.save();
    res.json(entry);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// PUT /api/timetable/:id
// Coordinator only: update a timetable entry
// ─────────────────────────────────────────────
router.put('/:id', auth, isCoordinator, async (req, res) => {
  try {
    let entry = await Timetable.findById(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Entry not found' });

    entry = await Timetable.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(entry);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// DELETE /api/timetable/:id
// Coordinator only: delete a timetable entry
// ─────────────────────────────────────────────
router.delete('/:id', auth, isCoordinator, async (req, res) => {
  try {
    let entry = await Timetable.findById(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Entry not found' });

    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ message: 'Entry removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
