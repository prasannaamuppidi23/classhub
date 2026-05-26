const express = require('express');
const router = express.Router();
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

router.post('/chat', auth, (req, res) => {
  const { message } = req.body;
  const lowercaseMsg = message.toLowerCase();

  let reply = "I'm your AI Study Assistant. I can help you with your timetable, attendance, or upcoming assignments. What do you need help with?";

  if (lowercaseMsg.includes('attendance')) {
    reply = "Based on your records, your attendance is currently looking good. Keep maintaining above 75% to avoid any issues before finals!";
  } else if (lowercaseMsg.includes('timetable') || lowercaseMsg.includes('class')) {
    reply = "You can view your full timetable in the Timetable tab. Let me know if you want to know what your next class is!";
  } else if (lowercaseMsg.includes('assignment') || lowercaseMsg.includes('grade')) {
    reply = "Make sure to check the Assignments dashboard. You have a few deadlines approaching this week!";
  } else if (lowercaseMsg.includes('hello') || lowercaseMsg.includes('hi')) {
    reply = "Hello! How can I assist you with your studies today?";
  } else if (lowercaseMsg.includes('thank')) {
    reply = "You're very welcome! Let me know if you need anything else.";
  }

  // Simulate a bit of network delay for "AI thinking"
  setTimeout(() => {
    res.json({ reply });
  }, 1000);
});

module.exports = router;
