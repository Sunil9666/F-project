const express = require("express");
const Employee = require("../models/employee");

const router = express.Router();

// GET all employees
router.get("/", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// ADD employee
router.post("/add", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const saved = await employee.save();
    res.json(saved);
  } catch (err) {
    console.error('Error adding employee:', err);
    res.status(500).json({ error: 'Error adding employee' });
  }
});

// UPDATE employee
router.put("/:id", async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE employee
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

module.exports = router;
