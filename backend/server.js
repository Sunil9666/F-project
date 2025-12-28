const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Employee routes
app.use("/api/employees", require("./routes/employeeRoutes"));

// Payroll & Attendance routes
app.use("/api/employees/payroll", require("./routes/payrollRoutes"));
app.use("/api/employees/attendance", require("./routes/attendanceRoutes"));

// Auth routes (LOGIN & REGISTER)
app.use("/api/auth", require("./routes/authRoutes"));


// Test route
app.get("/", (req, res) => {
  res.send("Backend running");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
