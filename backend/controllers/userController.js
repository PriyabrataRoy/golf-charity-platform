const User = require("../models/User");
// ✅ GET USER DATA
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        res.json(user);

    } catch (err) {
        res.status(500).send("Server Error");
    }
};
// Select Charity
exports.selectCharity = async (req, res) => {
    try {
        const { charityId } = req.body;
        const userId = req.user.id;

        const user = await User.findById(userId);
        user.charity = charityId;

        await user.save();

        res.json({ msg: "Charity selected", charity: user.charity });

    } catch (err) {
        res.status(500).send("Server Error");
    }
};

//Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (err) {
        res.status(500).send("Server Error");
    }
};