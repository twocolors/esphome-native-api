const { pb } = require('../utils/messages');
const Base = require('./Base')

// string icon = 5;
// bool disabled_by_default = 6;
// EntityCategory entity_category = 7;
// uint32 device_id = 8;
class DateTime extends Base {
    constructor(data) {
        super(data);
    }
    // fixed32 key = 1;
    // fixed32 epoch_seconds = 2;
    // uint32 device_id = 3;
    static commandService(connection, {
        key,
        epochSeconds,
        deviceId
    }) {
        if (!connection) throw new Error('connection is not attached');
        const message = new pb.DateTimeCommandRequest();
        message.setKey(key);
        message.setEpochSeconds(epochSeconds);
        if (deviceId !== undefined) message.setDeviceId(deviceId);
        connection.sendCommandMessage(message);
    }
    command(data) {
        this.constructor.commandService(this.connection, { ...data, key: this.config.key, deviceId: this.config.deviceId });
    }
    setEpochSeconds(epochSeconds) {
        this.command({ epochSeconds });
    }
}

module.exports = DateTime;
