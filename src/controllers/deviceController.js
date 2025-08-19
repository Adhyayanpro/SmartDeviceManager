const Device = require("../models/Device");
const { triggerDeviceDeactivation, getInactiveDevicesCount } = require("../services/backgroundJobs");

exports.registerDevice = async (req, res) => {
  try {
    const { name, type, status } = req.body;
    const device = await Device.create({ name, type, status, owner_id: req.user._id });
    res.json({ success: true, device });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDevices = async (req, res) => {
  try {
    const { type, status } = req.query;
    const filters = { owner_id: req.user._id };
    if (type) filters.type = type;
    if (status) filters.status = status;

    const devices = await Device.find(filters);
    res.json({ success: true, devices });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateDevice = async (req, res) => {
  try {
    const device = await Device.findOneAndUpdate(
      { _id: req.params.id, owner_id: req.user._id },
      req.body,
      { new: true }
    );
    res.json({ success: true, device });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteDevice = async (req, res) => {
  try {
    await Device.findOneAndDelete({ _id: req.params.id, owner_id: req.user._id });
    res.json({ success: true, message: "Device deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.heartbeat = async (req, res) => {
  try {
    const device = await Device.findOneAndUpdate(
      { _id: req.params.id, owner_id: req.user._id },
      { 
        status: req.body.status, 
        last_active_at: new Date() 
      },
      { new: true }
    );
    
    if (!device) {
      return res.status(404).json({ message: "Device not found" });
    }
    
    res.json({ 
      success: true, 
      message: "Device heartbeat recorded", 
      last_active_at: device.last_active_at,
      status: device.status
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.triggerBackgroundJob = async (req, res) => {
  try {
    await triggerDeviceDeactivation();
    res.json({ success: true, message: "Background job triggered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBackgroundJobStatus = async (req, res) => {
  try {
    const inactiveCount = await getInactiveDevicesCount();
    res.json({ 
      success: true, 
      inactive_devices_count: inactiveCount,
      message: `Found ${inactiveCount} devices that will be deactivated in next run`
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};