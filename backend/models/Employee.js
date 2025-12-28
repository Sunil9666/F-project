const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  department: {
    type: String
  },
  role: {
    type: String
  },
  status: {
    type: String,
    default: 'Active'
  },
  joinDate: {
    type: Date,
    default: Date.now
  },
  salary: {
    type: Number
  }
});

module.exports = mongoose.model("Employee", employeeSchema);
