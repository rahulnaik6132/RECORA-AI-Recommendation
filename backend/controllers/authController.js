const User = require("../models/User");
const LoginHistory = require("../models/LoginHistory");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* ================= REGISTER ================= */
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Only check for existing email (not username)
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Save registration history
    await LoginHistory.create({
      userId: user._id,
      name: user.name,
      email: user.email,
      action: "register",
      ipAddress: req.ip || req.connection.remoteAddress || "Unknown",
      userAgent: req.headers["user-agent"] || "Unknown",
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.log("Registration error:", err);
    // Handle MongoDB duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({ message: "User already exists" });
    }
    res.status(500).json({ message: "Registration failed: " + err.message });
  }
};

/* ================= LOGIN (USERNAME OR EMAIL) ================= */
exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const user = await User.findOne({
      $or: [{ email: identifier }, { name: identifier }],
    });

    if (!user) {
      return res.status(400).json({
        message: "User does not exist",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // Save login history
    await LoginHistory.create({
      userId: user._id,
      name: user.name,
      email: user.email,
      action: "login",
      ipAddress: req.ip || req.connection.remoteAddress || "Unknown",
      userAgent: req.headers["user-agent"] || "Unknown",
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      email: user.email,
      name: user.name,
      isBlocked: user.isBlocked || false,
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};

/* ================= GET LOGIN HISTORY (ADMIN) ================= */
exports.getLoginHistory = async (req, res) => {
  try {
    const history = await LoginHistory.find()
      .sort({ loginTime: -1 })
      .limit(50);

    res.json(history);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch login history" });
  }
};

/* ================= GET ALL USERS (ADMIN) ================= */
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({}, "name email isBlocked createdAt")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

/* ================= BLOCK USER (ADMIN) ================= */
exports.blockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndUpdate(
      userId,
      { isBlocked: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User blocked successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Failed to block user" });
  }
};

/* ================= UNBLOCK USER (ADMIN) ================= */
exports.unblockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndUpdate(
      userId,
      { isBlocked: false },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User unblocked successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Failed to unblock user" });
  }
};

/* ================= PLACEHOLDERS (NO ERROR) ================= */
exports.forgotPassword = (req, res) => {
  res.json({ message: "Forgot password endpoint working" });
};

exports.resetPassword = (req, res) => {
  res.json({ message: "Reset password endpoint working" });
};

exports.sendWhatsAppOTP = (req, res) => {
  res.json({ message: "WhatsApp OTP sent (demo)" });
};

exports.verifyWhatsAppOTP = (req, res) => {
  res.json({ message: "WhatsApp OTP verified (demo)" });
};
