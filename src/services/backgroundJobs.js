const cron = require('node-cron');
const Device = require('../models/Device');

const deactivateInactiveDevices = async () => {
  try {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    
    const inactiveDevices = await Device.find({
      last_active_at: { $lt: twentyFourHoursAgo },
      status: 'active'
    });

    if (inactiveDevices.length > 0) {
      const result = await Device.updateMany(
        {
          last_active_at: { $lt: twentyFourHoursAgo },
          status: 'active'
        },
        {
          $set: { 
            status: 'inactive',
            updatedAt: new Date()
          }
        }
      );

      console.log(`Background Job: Deactivated ${result.modifiedCount} inactive devices at ${new Date().toISOString()}`);
      
      inactiveDevices.forEach(device => {
        console.log(`Device ${device.name} (${device._id}) deactivated - Last active: ${device.last_active_at}`);
      });
    } else {
      console.log(`Background Job: No inactive devices found at ${new Date().toISOString()}`);
    }
  } catch (error) {
    console.error('Background Job Error - Deactivate Inactive Devices:', error);
  }
};

const scheduleDeviceDeactivation = () => {
  cron.schedule('0 * * * *', () => {
    console.log(`Background Job: Starting device deactivation check at ${new Date().toISOString()}`);
    deactivateInactiveDevices();
  });

  console.log('Background Job: Device deactivation job scheduled to run every hour');
};

const triggerDeviceDeactivation = async () => {
  console.log('Background Job: Manually triggered device deactivation');
  await deactivateInactiveDevices();
};

const getInactiveDevicesCount = async () => {
  try {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const count = await Device.countDocuments({
      last_active_at: { $lt: twentyFourHoursAgo },
      status: 'active'
    });
    return count;
  } catch (error) {
    console.error('Error getting inactive devices count:', error);
    return 0;
  }
};

module.exports = {
  scheduleDeviceDeactivation,
  triggerDeviceDeactivation,
  deactivateInactiveDevices,
  getInactiveDevicesCount
};
