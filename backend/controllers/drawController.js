const Draw = require("../models/Draw");
const User = require("../models/User");

// Generate random numbers (1–45, unique)
const generateNumbers = () => {
    let nums = [];
    while (nums.length < 5) {
        let num = Math.floor(Math.random() * 45) + 1;
        if (!nums.includes(num)) nums.push(num);
    }
    return nums;
};

// RUN DRAW
exports.runDraw = async (req, res) => {
    try {
        const drawNumbers = generateNumbers();

        // ✅ Get eligible users
        const users = await User.find({
            isSubscribed: true,
            scores: { $exists: true, $ne: [] }
        });

        let winners = [];

        for (const user of users) {

            const userScores = user.scores.map(s => s.value);

            const matchCount = userScores.filter(score =>
                drawNumbers.includes(score)
            ).length;

            // ✅ Only 3+ matches
            if (matchCount >= 3) {

                // 🔥 Prize logic
                let prize = 0;

                if (matchCount === 3) prize = 500;
                else if (matchCount === 4) prize = 2000;
                else if (matchCount === 5) prize = 10000;

                winners.push({
                    userId: user._id,
                    matchCount,
                    prize
                });
            }
        }

        // ✅ Create draw with embedded winners
        const draw = new Draw({
            numbers: drawNumbers,
            winners
        });

        await draw.save();

        res.json({
            message: "Draw executed successfully",
            drawNumbers,
            totalWinners: winners.length,
            winners
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

// ✅ GET ALL DRAWS
exports.getDraws = async (req, res) => {
    try {
        const draws = await Draw.find()
            .populate("winners.userId", "name email")
            .sort({ createdAt: -1 });

        res.json(draws);
    } catch (err) {
        res.status(500).send("Server Error");
    }
};