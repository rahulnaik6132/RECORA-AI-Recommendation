const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, sparse: true }, // 📱 Optional for WhatsApp (sparse allows multiple nulls)
  password: { type: String, required: true },

  // 🚫 BLOCKED STATUS
  isBlocked: { type: Boolean, default: false },

  // 🔐 EMAIL RESET
  resetPasswordToken: String,
  resetPasswordExpire: Date,

  // 📲 WHATSAPP OTP RESET
  resetOTP: String,
  resetOTPExpire: Date,
});

module.exports = mongoose.model("User", userSchema);
