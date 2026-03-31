const User = require("../models/User");

module.exports = async (req, res, next) => {
    const user = await User.findById(req.user.id);

    if (!user.isSubscribed || new Date() > user.subscriptionExpiry) {
        return res.status(403).json({ msg: "Subscription expired" });
    }

    next();
};