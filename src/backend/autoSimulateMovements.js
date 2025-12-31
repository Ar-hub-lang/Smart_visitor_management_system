const mongoose = require("mongoose");
require("dotenv").config();

const Visitor = require("./models/Visitor");
const Movement = require("./models/Movement");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("DB connection failed", err));

const zones = ["Lobby", "Conference Room", "Cafeteria", "Reception", "Meeting Room"];

async function simulateMovement() {
  try {
    const visitors = await Visitor.find();
    if (visitors.length === 0) {
      console.log("No visitors found. Register some visitors first.");
      return;
    }

    const visitor = visitors[Math.floor(Math.random() * visitors.length)];

    const zone = zones[Math.floor(Math.random() * zones.length)];

    await Movement.create({
      visitorId: visitor._id,
      zone,
      timestamp: new Date()
    });

    console.log(`Movement recorded: ${visitor.name} → ${zone}`);
  } catch (err) {
    console.error(err);
  }
}
setInterval(simulateMovement, 5000);
