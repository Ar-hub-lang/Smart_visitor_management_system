// backend/routes/MovementRoutes.js
const express = require("express");
const router = express.Router();
const Movement = require("../models/Movement");

router.get("/", async (req, res) => {
  try {
    const movements = await Movement.find().sort({ createdAt: -1 }).limit(100);
    res.json(movements);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch movements" });
  }
});

module.exports = router;
