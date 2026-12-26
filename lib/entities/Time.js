const { pb } = require('../utils/messages');
const Base = require('./Base')

// string icon = 5;
// bool disabled_by_default = 6;
// EntityCategory entity_category = 7;
// uint32 device_id = 8;
class Time extends Base {
    constructor(data) {
        super(data);
    }
    // fixed32 key = 1;
    // uint32 hour = 2;
    // uint32 minute = 3;
    // uint32 second = 4;
    // uint32 device_id = 5;
    static commandService(connection, {
        key,
        hour,
        minute,
        second = 0,
        deviceId
    }) {
        if (!connection) throw new Error('connection is not attached');
        const message = new pb.TimeCommandRequest();
        message.setKey(key);
        message.setHour(hour);
        message.setMinute(minute);
        message.setSecond(second);
        if (deviceId !== undefined) message.setDeviceId(deviceId);
        connection.sendCommandMessage(message);
    }
    command(data) {
        this.constructor.commandService(this.connection, { ...data, key: this.config.key, deviceId: this.config.deviceId });
    }
    setTime(hour, minute, second) {
        this.command({ hour, minute, second });
    }
}

module.exports = Time;
