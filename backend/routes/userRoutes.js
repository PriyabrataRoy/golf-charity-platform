const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// 🔥 FIX: import all in ONE line
const { 
  getUser, 
  selectCharity, 
  getAllUsers 
} = require("../controllers/userController");

// ✅ Routes
router.get("/me", auth, getUser);
router.post("/select-charity", auth, selectCharity);

// 🔥 ADMIN ROUTE (FIXED)
router.get("/all", auth, admin, getAllUsers);

module.exports = router;