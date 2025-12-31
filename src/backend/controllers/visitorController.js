const Visitor = require("../models/Visitor");

exports.registerVisitor = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const visitor = await Visitor.create({ name, email });
    res.status(201).json(visitor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to register visitor" });
  }
};
