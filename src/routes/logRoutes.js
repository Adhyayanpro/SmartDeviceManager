const express = require("express");
const { createLog, getLogs, getUsage } = require("../controllers/logController");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/:id/logs", auth, createLog);
router.get("/:id/logs", auth, getLogs);
router.get("/:id/usage", auth, getUsage);

module.exports = router;