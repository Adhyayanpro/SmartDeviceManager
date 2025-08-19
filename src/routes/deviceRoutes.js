const express = require("express");
const { registerDevice, getDevices, updateDevice, deleteDevice, heartbeat, triggerBackgroundJob, getBackgroundJobStatus } = require("../controllers/deviceController");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/", auth, registerDevice);
router.get("/", auth, getDevices);
router.patch("/:id", auth, updateDevice);
router.delete("/:id", auth, deleteDevice);
router.post("/:id/heartbeat", auth, heartbeat);

// Background job management routes (admin only)
router.post("/background-job/trigger", auth, triggerBackgroundJob);
router.get("/background-job/status", auth, getBackgroundJobStatus);

module.exports = router;