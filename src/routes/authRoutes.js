const express = require("express");

const router = express.Router();
const { protect } = require('../middleware/protect');

const {
  registerUser,
  loginUser,
  setupMpin,
  getUserProfile
} = require("../controller/authController");

router.post("/register", registerUser);
router.post('/setup-mpin', protect, setupMpin);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);

module.exports = router;