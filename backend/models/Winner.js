const mongoose = require("mongoose");

const winnerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    drawId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Draw",
        required: true
    },

    matchCount: {
        type: Number,
        required: true
    },

    // 🔥 ADD THIS (VERY IMPORTANT)
    prize: {
        type: Number,
        default: 0
    },

    // 📤 Proof upload
    proof: {
        type: String, // image URL
        default: ""
    },

    // ✅ Admin verification
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    },

    // 💰 Payment tracking
    paymentStatus: {
        type: String,
        enum: ["pending", "paid"],
        default: "pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Winner", winnerSchema);