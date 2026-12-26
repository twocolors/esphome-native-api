const Base = require('./Base')

// string icon = 5;
// bool disabled_by_default = 6;
// EntityCategory entity_category = 7;
// string device_class = 8;
// repeated string event_types = 9;
// uint32 device_id = 10;
class Event extends Base {
    constructor(data) {
        super(data);
    }
    // the only entity whose state message is not called <type>StateResponse
    static getStateResponseName() {
        return 'EventResponse';
    }
}

module.exports = Event;
