const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async function (req, res, next) {
    let token = req.header("Authorization");

   
    if (!token) {
        return res.status(401).json({ msg: "No token, authorization denied" });
    }

    try {
        // ✅ Handle "Bearer TOKEN"
        if (token.startsWith("Bearer ")) {
            token = token.split(" ")[1];
        }

        // ✅ Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // ✅ Get full user from DB (IMPORTANT for role)
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({ msg: "User not found" });
        }

        // ✅ Attach user to request
        req.user = user;

        next();

    } catch (err) {
        res.status(401).json({ msg: "Token is not valid" });
    }
};