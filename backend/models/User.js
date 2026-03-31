const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

    // Subscription
    isSubscribed: {
        type: Boolean,
        default: false
    },
    subscriptionType: {
        type: String, // monthly / yearly
        default: "none"
    },
    subscriptionExpiry: {
        type: Date
    },

    // 🔥 FIXED CHARITY (IMPORTANT)
    charity: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Charity",
        default: null
    },

    // Scores (max 5)
    scores: [
        {
            value: Number,
            date: Date
        }
    ],

    role: {
        type: String,
        default: "user"
    }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);