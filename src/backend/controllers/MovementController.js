const Movement = require("../models/Movement");
exports.getMovements = async (req, res) => {
  try {
    const movements = await Movement.find()
      .populate("visitor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(movements);
  } catch (error) {
    console.error("Fetch movements error:", error);
    res.status(500).json({ message: "Failed to fetch movements" });
  }
};

exports.createMovement = async (req, res) => {
  try {
    const { visitor, location } = req.body;

    if (!visitor || !location) {
      return res.status(400).json({ message: "Visitor and location required" });
    }

    const movement = await Movement.create({
      visitor,
      location
    });

    res.status(201).json(movement);
  } catch (error) {
    console.error("Create movement error:", error);
    res.status(500).json({ message: "Failed to record movement" });
  }
};
