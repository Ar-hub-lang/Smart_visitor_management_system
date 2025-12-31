const VisitLog = require("../models/VisitLog");

exports.entryScan = async (req, res) => {
  const { visitorId } = req.body;

  const log = await VisitLog.create({
    visitorId,
    entryTime: new Date(),
    zonesVisited: []
  });

  res.json({ message: "Entry recorded", log });
};

exports.exitScan = async (req, res) => {
  const { visitorId } = req.body;

  const log = await VisitLog.findOne({ visitorId, exitTime: null });

  log.exitTime = new Date();
  const duration =
    (log.exitTime - log.entryTime) / (1000 * 60);

  log.overstayed = duration > 60;
  await log.save();

  res.json({ message: "Exit recorded", log });
};
