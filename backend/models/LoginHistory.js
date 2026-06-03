const mongoose = require("mongoose");

const loginHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  action: {
    type: String,
    enum: ["login", "register"],
    default: "login",
  },
  loginTime: {
    type: Date,
    default: Date.now,
  },
  ipAddress: {
    type: String,
    default: "Unknown",
  },
  userAgent: {
    type: String,
    default: "Unknown",
  },
});

// Index for efficient queries
loginHistorySchema.index({ loginTime: -1 });
loginHistorySchema.index({ userId: 1, loginTime: -1 });

module.exports = mongoose.model("LoginHistory", loginHistorySchema);
