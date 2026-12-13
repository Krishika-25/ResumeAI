
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getMyProfile,
  updateMyProfile,
  changeMyPassword,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Signup route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

// Get logged-in user's profile
router.get("/profile", protect, getMyProfile);

// Update logged-in user's profile
router.put("/profile", protect, updateMyProfile);
// Change logged-in user's password
router.put("/change-password", protect, changeMyPassword);

module.exports = router;
