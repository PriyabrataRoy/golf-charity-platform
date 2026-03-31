const express = require("express");
const router = express.Router();
const { runDraw } = require("../controllers/drawController");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const { getDraws } = require("../controllers/drawController");



router.post("/run", auth, admin, runDraw);
router.get("/", auth, getDraws);
module.exports = router;