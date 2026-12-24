import jwt from "jsonwebtoken";
import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router();

/* ========== SIGN UP ========== */
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  try {
  // Check empty fields
  if (!username || !password || !username.trim() || !password.trim()) {
    return res.json({
      success: false,
      message: "Username and password are required"
    });
  }

  // Check minimum password length
  if (password.length < 8) {
    return res.json({
      success: false,
      message: "Password must be at least 8 characters long"
    });
  }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      password: hashedPassword
    });

    await user.save();

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Signup failed" });
  }
});

/* ========== LOGIN ========== */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.json({
        success: false,
        message: "Invalid credentials"
      });
    }

    // Compare entered password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
  { userId: user._id.toString() },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
);

res.json({
  success: true,
  token,
  userId: user._id,
  username: user.username
});

  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Login failed" });
  }
});

export default router;
