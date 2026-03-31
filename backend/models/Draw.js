const mongoose = require("mongoose");

const drawSchema = new mongoose.Schema({
    numbers: {
        type: [Number], // 5 random numbers
        required: true
    },

    winners: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },

            matchCount: {
                type: Number,
                required: true
            },

            prize: {
                type: Number,
                default: 0
            }
        }
    ],

    date: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

module.exports = mongoose.model("Draw", drawSchema);