const express = require('express');
const Payroll = require('../models/Payroll');

const router = express.Router();

// Add payroll record
router.post('/add', async (req, res) => {
  try {
    const { employeeId, baseSalary, bonus, deductions, paymentMonth } = req.body;
    if (!employeeId || !baseSalary) return res.status(400).json({ error: 'employeeId and baseSalary are required' });

    const payroll = new Payroll({
      employeeId,
      baseSalary: parseFloat(baseSalary) || 0,
      bonus: parseFloat(bonus) || 0,
      deductions: parseFloat(deductions) || 0,
      paymentMonth
    });

    const saved = await payroll.save();
    res.json({ message: 'Payroll record added', payroll: saved });
  } catch (err) {
    console.error('Payroll add error:', err);
    res.status(500).json({ error: err.message || 'Error adding payroll record' });
  }
});

module.exports = router;
