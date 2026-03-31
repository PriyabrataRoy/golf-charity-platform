const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
    uploadProof,
    verifyWinner,
    markAsPaid,
    getWinners
} = require("../controllers/winnerController");


// 🏆 PUBLIC - Anyone can see winners
router.get("/", getWinners);


// 👤 USER ROUTES
router.post("/upload-proof", auth, uploadProof);


// ⚙️ ADMIN ROUTES
router.post("/verify", auth, admin, verifyWinner);
router.post("/pay", auth, admin, markAsPaid);


module.exports = router;