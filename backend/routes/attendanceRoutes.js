const express = require('express');
const Attendance = require('../models/Attendance');

const router = express.Router();

// Add attendance record
router.post('/add', async (req, res) => {
  try {
    const { employeeId, attendanceDate, status } = req.body;
    if (!employeeId || !attendanceDate || !status) return res.status(400).json({ error: 'employeeId, attendanceDate and status are required' });

    const attendance = new Attendance({
      employeeId,
      attendanceDate: new Date(attendanceDate),
      status
    });

    const saved = await attendance.save();
    res.json({ message: 'Attendance record added', attendance: saved });
  } catch (err) {
    console.error('Attendance add error:', err);
    res.status(500).json({ error: err.message || 'Error adding attendance record' });
  }
});

module.exports = router;
