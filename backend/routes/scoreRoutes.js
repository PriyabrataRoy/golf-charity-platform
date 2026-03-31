const express = require("express");
const router = express.Router();
const { addScore } = require("../controllers/scoreController");
const auth = require("../middleware/authMiddleware");

// Protected route
router.post("/add", auth, addScore);

module.exports = router;