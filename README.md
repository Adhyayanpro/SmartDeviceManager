Curvvtech Backend Assignment

Postman Collection

- **Public Collection**: https://www.postman.com/adhyayanojha/db/collection/krfcy1i/curvvtech?action=share&creator=0

Project Overview
- IoT Device Management System: RESTful API backend for managing smart devices, sensors, and IoT equipment
- User Authentication: JWT-based authentication with secure cookie management and role-based access control
- Real-time Monitoring: Device heartbeat system with automatic status tracking and background job management
- Data Logging & Analytics: Comprehensive logging system with usage statistics and device activity monitoring
- bckground Automation: Intelligent device deactivation system that automatically manages inactive devices every hour

API Endpoints

 Auth
- POST `/auth/signup` - Register a new user account
- POST `/auth/login` - Authenticate user and return JWT token with cookie

Devices
- POST `/devices` - Register a new device for the authenticated user
- GET `/devices` - Retrieve all devices belonging to the authenticated user
- PATCH `/devices/:id` - Update device information by ID
- DELETE `/devices/:id` - Remove a device by ID
- POST `/devices/:id/heartbeat` - Update device status and last active timestamp

Logs
- POST `/devices/:id/logs` - Create a new log entry for a specific device
- GET `/devices/:id/logs?limit=10` - Retrieve recent logs for a device with optional limit
- GET `/devices/:id/usage?range=24h` - Get device usage statistics for the last 24 hours

Advanced Features

Background Job System
- **Automatic Device Deactivation**: Automatically deactivates devices inactive for >24 hours
- **Scheduled Execution**: Runs every hour to check and update device statuses
- **Manual Control**: POST `/devices/background-job/trigger` to manually run, GET `/devices/background-job/status` to check pending deactivations
- **Real-time Monitoring**: Console logs all deactivation activities with timestamps
- **Smart Management**: Only affects 'active' devices, preserving manual status changes

