const User = require("../models/User");

// ADD SCORE
exports.addScore = async (req, res) => {
    try {
        const { value, date } = req.body;
        const userId = req.user.id;

        const user = await User.findById(userId);

        // ❌ User not found
        if (!user) {
            return res.status(404).send("User not found");
        }

        // 🔥 IMPORTANT: Check subscription
        if (!user.isSubscribed) {
            return res.status(403).send("Not subscribed");
        }

        // ✅ Add score
        user.scores.push({ value, date });

        // Keep only last 5 scores
        if (user.scores.length > 5) {
            user.scores.shift();
        }

        await user.save();

        res.json(user.scores);

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};