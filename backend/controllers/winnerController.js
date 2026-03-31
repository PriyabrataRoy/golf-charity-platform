const Winner = require("../models/Winner");

// ✅ Upload proof (User)
exports.uploadProof = async (req, res) => {
    try {
        const { winnerId, proof } = req.body;
        const userId = req.user.id;

        const winner = await Winner.findById(winnerId);

        if (!winner) {
            return res.status(404).json({ msg: "Winner not found" });
        }

        // 🔥 Only owner can upload proof
        if (winner.userId.toString() !== userId) {
            return res.status(403).json({ msg: "Unauthorized" });
        }

        // 🔥 Prevent upload after approval
        if (winner.status === "approved") {
            return res.status(400).json({ msg: "Already approved" });
        }

        winner.proof = proof;
        winner.status = "pending";

        await winner.save();

        res.json({ msg: "Proof uploaded", winner });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

// ✅ VERIFY WINNER (Admin)
exports.verifyWinner = async (req, res) => {
    try {
        const { winnerId, status } = req.body;

        const winner = await Winner.findById(winnerId);

        if (!winner) {
            return res.status(404).json({ msg: "Winner not found" });
        }

        // 🔥 Validate status
        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({ msg: "Invalid status" });
        }

        winner.status = status;

        await winner.save();

        res.json({ msg: "Winner updated", winner });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

// ✅ MARK AS PAID (Admin)
exports.markAsPaid = async (req, res) => {
    try {
        const { winnerId } = req.body;

        const winner = await Winner.findById(winnerId);

        if (!winner) {
            return res.status(404).json({ msg: "Winner not found" });
        }

        // 🔥 Only approved winners can be paid
        if (winner.status !== "approved") {
            return res.status(400).json({ msg: "Winner not approved yet" });
        }

        winner.paymentStatus = "paid";

        await winner.save();

        res.json({ msg: "Payment marked as paid", winner });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

// ✅ GET ALL WINNERS
exports.getWinners = async (req, res) => {
    try {
        const winners = await Winner.find()
            .populate("userId", "name email")
            .populate("drawId", "numbers createdAt"); // 🔥 extra info

        res.json(winners);

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};