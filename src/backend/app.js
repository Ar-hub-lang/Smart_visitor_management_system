const express = require("express");
const cors = require("cors");

const visitorRoutes = require("./routes/VisitorRoutes");
const movementRoutes = require("./routes/MovementRoutes");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);

app.use("/api/visitors", visitorRoutes);
app.use("/api/movements", movementRoutes);

module.exports = app;
