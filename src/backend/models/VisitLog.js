const mongoose = require("mongoose");

const VisitLogSchema = new mongoose.Schema(
  {
    visitorId: { type: mongoose.Schema.Types.ObjectId, ref: "Visitor" },
    entryTime: Date,
    exitTime: Date,
    zonesVisited: [String],
    overstayed: Boolean
  },
  { timestamps: true }
);

module.exports = mongoose.model("VisitLog", VisitLogSchema);
