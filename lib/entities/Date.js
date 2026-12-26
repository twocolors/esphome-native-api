const { pb } = require('../utils/messages');
const Base = require('./Base')

// string icon = 5;
// bool disabled_by_default = 6;
// EntityCategory entity_category = 7;
// uint32 device_id = 8;
class Date extends Base {
    constructor(data) {
        super(data);
    }
    // fixed32 key = 1;
    // uint32 year = 2;
    // uint32 month = 3;
    // uint32 day = 4;
    // uint32 device_id = 5;
    static commandService(connection, {
        key,
        year,
        month,
        day,
        deviceId
    }) {
        if (!connection) throw new Error('connection is not attached');
        const message = new pb.DateCommandRequest();
        message.setKey(key);
        message.setYear(year);
        message.setMonth(month);
        message.setDay(day);
        if (deviceId !== undefined) message.setDeviceId(deviceId);
        connection.sendCommandMessage(message);
    }
    command(data) {
        this.constructor.commandService(this.connection, { ...data, key: this.config.key, deviceId: this.config.deviceId });
    }
    setDate(year, month, day) {
        this.command({ year, month, day });
    }
}

module.exports = Date;
