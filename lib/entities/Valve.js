const { pb } = require('../utils/messages');
const Base = require('./Base')

// string icon = 5;
// bool disabled_by_default = 6;
// EntityCategory entity_category = 7;
// string device_class = 8;
// bool assumed_state = 9;
// bool supports_position = 10;
// bool supports_stop = 11;
// uint32 device_id = 12;
class Valve extends Base {
    constructor(data) {
        super(data);
    }
    // fixed32 key = 1;
    // bool has_position = 2;
    // float position = 3;
    // bool stop = 4;
    // uint32 device_id = 5;
    static commandService(connection, {
        key,
        position,
        stop,
        deviceId
    }) {
        if (!connection) throw new Error('connection is not attached');
        const message = new pb.ValveCommandRequest();
        message.setKey(key);
        if (position !== undefined) {
            message.setHasPosition(true);
            message.setPosition(position);
        }
        if (stop !== undefined) message.setStop(stop);
        if (deviceId !== undefined) message.setDeviceId(deviceId);
        connection.sendCommandMessage(message);
    }
    command(data) {
        this.constructor.commandService(this.connection, { ...data, key: this.config.key, deviceId: this.config.deviceId });
    }
    open() {
        this.command({ position: 1 });
    }
    close() {
        this.command({ position: 0 });
    }
    setPosition(position) {
        if (!this.config.supportsPosition) throw new Error('position is not supported');
        this.command({ position });
    }
    stop() {
        if (!this.config.supportsStop) throw new Error('stop is not supported');
        this.command({ stop: true });
    }
}

module.exports = Valve;
