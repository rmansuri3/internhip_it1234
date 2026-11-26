const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password || !email.trim() || !password.trim()) {
      return res.status(400).json({
        error: "Email and password are required"
      });
    }

    // 1. Find user by email
    const user = await User.findOne({ email: email.trim().toLowerCase() });

    // Use the same message for unknown email and wrong password
    if (!user) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    // 2. Compare entered password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    // 3. Create JWT token
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 4. Send successful response
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ error: "Server error" });
  }
};
