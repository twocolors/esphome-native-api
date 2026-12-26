const { pb } = require('../utils/messages');
const Base = require('./Base')

// string icon = 5;
// bool disabled_by_default = 6;
// EntityCategory entity_category = 7;
// string device_class = 8;
// uint32 device_id = 9;
class Update extends Base {
    constructor(data) {
        super(data);
    }
    // fixed32 key = 1;
    // UpdateCommand command = 2;
    // uint32 device_id = 3;
    static commandService(connection, {
        key,
        command,
        deviceId
    }) {
        if (!connection) throw new Error('connection is not attached');
        const message = new pb.UpdateCommandRequest();
        message.setKey(key);
        message.setCommand(command);
        if (deviceId !== undefined) message.setDeviceId(deviceId);
        connection.sendCommandMessage(message);
    }
    command(data) {
        this.constructor.commandService(this.connection, { ...data, key: this.config.key, deviceId: this.config.deviceId });
    }
    // flashes the new firmware right away
    install() {
        this.command({ command: pb.UpdateCommand.UPDATE_COMMAND_UPDATE });
    }
    check() {
        this.command({ command: pb.UpdateCommand.UPDATE_COMMAND_CHECK });
    }
}

module.exports = Update;
