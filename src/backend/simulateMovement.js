const mongoose = require("mongoose");
require("dotenv").config();

const Visitor = require("./models/Visitor");
const Movement = require("./models/Movement");


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("DB connection failed", err));

async function simulateMovements() {
  try {
    const visitors = await Visitor.find(); 
    if (visitors.length === 0) {
      console.log("No visitors found. Register some visitors first.");
      return;
    }

    const zones = ["Lobby", "Conference Room", "Cafeteria", "Reception", "Meeting Room"];

    await Movement.deleteMany({});

    for (const visitor of visitors) {
   
      const movementCount = Math.floor(Math.random() * 5) + 1;

      for (let i = 0; i < movementCount; i++) {
        const randomZone = zones[Math.floor(Math.random() * zones.length)];
        await Movement.create({
          visitorId: visitor._id,
          zone: randomZone,
          timestamp: new Date()
        });
      }
    }

    console.log("Movements simulated successfully!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

simulateMovements();
