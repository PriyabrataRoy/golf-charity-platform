const Charity = require("../models/Charity");

// ✅ CREATE CHARITY (Admin)
exports.addCharity = async (req, res) => {
    try {
        const { name, description, image } = req.body;

        // 🔥 Validation
        if (!name) {
            return res.status(400).json({ msg: "Name is required" });
        }

        // 🔥 Prevent duplicate
        const exists = await Charity.findOne({ name });
        if (exists) {
            return res.status(400).json({ msg: "Charity already exists" });
        }

        const charity = new Charity({
            name,
            description,
            image
        });

        await charity.save();

        res.status(201).json({
            msg: "Charity created successfully",
            charity
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};


// ✅ GET ALL CHARITIES (Public)
exports.getCharities = async (req, res) => {
    try {
        const charities = await Charity.find().sort({ createdAt: -1 });

        res.json(charities);

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};


// ✅ UPDATE CHARITY (Admin)
exports.updateCharity = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, image } = req.body;

        const charity = await Charity.findById(id);

        if (!charity) {
            return res.status(404).json({ msg: "Charity not found" });
        }

        charity.name = name || charity.name;
        charity.description = description || charity.description;
        charity.image = image || charity.image;

        await charity.save();

        res.json({
            msg: "Charity updated",
            charity
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};


// ✅ DELETE CHARITY (Admin)
exports.deleteCharity = async (req, res) => {
    try {
        const { id } = req.params;

        const charity = await Charity.findById(id);

        if (!charity) {
            return res.status(404).json({ msg: "Charity not found" });
        }

        await Charity.findByIdAndDelete(id);

        res.json({
            msg: "Charity deleted successfully"
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};