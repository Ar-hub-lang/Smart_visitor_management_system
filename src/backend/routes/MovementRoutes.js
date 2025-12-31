const express = require("express");
const router = express.Router();

const {
  getMovements,
  createMovement
} = require("../controllers/MovementController");

router.get("/", getMovements);

router.post("/", createMovement);

module.exports = router;
