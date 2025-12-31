const Movement = require("../models/Movement");
const Visitor = require("../models/Visitor");
const getVisitorAnalytics = async (req, res) => {
  try {
    const data = await Movement.aggregate([
      {
        $group: {
          _id: "$zone",
          visitorCount: { $sum: 1 }
        }
      },
      {
        $project: {
          zone: "$_id",
          visitorCount: 1,
          _id: 0
        }
      }
    ]);

    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch analytics" });
  }
};

module.exports = { getVisitorAnalytics };

