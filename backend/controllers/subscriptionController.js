const User = require("../models/User");

// Subscribe
exports.subscribe = async (req, res) => {
    try {
        const { plan } = req.body; // monthly / yearly
        const userId = req.user.id;

        const user = await User.findById(userId);

        let expiry = new Date();

        if (plan === "monthly") {
            expiry.setMonth(expiry.getMonth() + 1);
        } else if (plan === "yearly") {
            expiry.setFullYear(expiry.getFullYear() + 1);
        }

        user.isSubscribed = true;
        user.subscriptionType = plan;
        user.subscriptionExpiry = expiry;

        await user.save();

        res.json({
            msg: "Subscribed successfully",
            expiry
        });

    } catch (err) {
        res.status(500).send("Server Error");
    }
};