const express = require("express");
const router = express.Router();
const { subscribe } = require("../controllers/subscriptionController");
const auth = require("../middleware/authMiddleware");

router.post("/subscribe", auth, subscribe);

module.exports = router;