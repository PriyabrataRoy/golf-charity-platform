const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
    addCharity,
    getCharities,
    updateCharity,
    deleteCharity
} = require("../controllers/charityController");

// 🔥 TEST ROUTE (IMPORTANT)
router.get("/test", (req, res) => {
    res.send("Charity route working ✅");
});

// PUBLIC
router.get("/", getCharities);

// ADMIN
router.post("/", auth, admin, addCharity);
router.put("/:id", auth, admin, updateCharity);
router.delete("/:id", auth, admin, deleteCharity);

module.exports = router;