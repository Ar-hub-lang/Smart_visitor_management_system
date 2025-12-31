const express = require("express");
const router = express.Router();
const Visitor = require("../models/Visitor");
router.post("/", async (req, res) => {
  try {
    const visitor = await Visitor.create(req.body);
    res.status(201).json(visitor);
  } catch (err) {
    res.status(500).json({ message: "Failed to register visitor" });
  }
});
router.get("/", async (req, res) => {
  try {
    const visitors = await Visitor.find();
    res.json(visitors);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch visitors" });
  }
});

module.exports = router;
