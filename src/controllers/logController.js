const Log = require("../models/Log");

exports.createLog = async (req, res) => {
  try {
    const { event, value } = req.body;
    const log = await Log.create({ device_id: req.params.id, event, value });
    res.json({ success: true, log });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getLogs = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const logs = await Log.find({ device_id: req.params.id }).sort({ timestamp: -1 }).limit(limit);
    res.json({ success: true, logs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUsage = async (req, res) => {
  try {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // Get all logs for the device
    const allLogs = await Log.find({ device_id: req.params.id });

    // Calculate total usage for last 24 hours
    const recentLogs = allLogs.filter(log => log.timestamp >= since);
    const totalCalculated = recentLogs.reduce((sum, log) => sum + log.value, 0);

    res.json({
      success: true,
      device_id: req.params.id,
      total_units_last_24h: totalCalculated
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};