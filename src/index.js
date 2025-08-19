const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const { scheduleDeviceDeactivation } = require("./services/backgroundJobs");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/auth", require("./routes/authRoutes"));
app.use("/devices", require("./routes/deviceRoutes"));
app.use("/devices", require("./routes/logRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  
  // Start background jobs
  scheduleDeviceDeactivation();
});