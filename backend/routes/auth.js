const express = require("express");
const router = express.Router();

const {
  register,
  login,
  forgotPassword,
  resetPassword,
  sendWhatsAppOTP,
  verifyWhatsAppOTP,
  getLoginHistory,
  getUsers,
  blockUser,
  unblockUser,
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

router.post("/whatsapp/send-otp", sendWhatsAppOTP);
router.post("/whatsapp/verify-otp", verifyWhatsAppOTP);

// Admin routes
router.get("/login-history", getLoginHistory);
router.get("/users", getUsers);
router.put("/users/:userId/block", blockUser);
router.put("/users/:userId/unblock", unblockUser);

module.exports = router;
