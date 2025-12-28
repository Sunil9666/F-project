const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

/**
 * REGISTER USER
 * POST /api/auth/register
 */
router.post("/register", async (req, res) => {
  try {
    console.log("Register request received:", req.body);
    
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      console.log("Validation failed - missing fields:", { name, email, password });
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("User already exists:", email);
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    // Ensure `username` is set to a unique value to avoid duplicate key errors
    let providedUsername = req.body.username || name || (email ? email.split('@')[0] : null);
    if (!providedUsername) providedUsername = 'user';
    // Always append a short timestamp to help ensure uniqueness
    const stamp = Date.now().toString().slice(-6);
    let usernameCandidate = `${providedUsername}-${stamp}`;

    const user = new User({
      username: usernameCandidate,
      name,
      email,
      password
    });

    await user.save();
    console.log("User registered successfully:", email);

    res.status(201).json({
      message: "Registration successful"
    });

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      message: "Registration failed: " + error.message
    });
  }
});

/**
 * LOGIN USER
 * POST /api/auth/login
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id },
      "secretkey",        // 🔴 move to .env later
      { expiresIn: "1d" }
    );

    // return user info (do not include password)
    const userPayload = {
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      isAdmin: user.isAdmin || false
    };

    res.json({
      message: "Login successful",
      token,
      user: userPayload
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Login failed"
    });
  }
});

module.exports = router;
