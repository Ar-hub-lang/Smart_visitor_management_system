const express = require("express");
const router = express.Router();
const { getVisitorAnalytics } = require("../controllers/AnalyticsController");

router.get("/zones", getVisitorAnalytics);

module.exports = router;
