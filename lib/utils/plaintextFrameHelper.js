const FrameHelper = require('./frameHelper');
const { varuint_to_bytes, recv_varuint } = require("./index");

class PlaintextFrameHelper extends FrameHelper {
    constructor(host, port) {
        super(host, port);
        this.socket.on("data", (data) => this.onData(data));
        this.socket.on("connect", () => this.onConnect());
    }

    serialize(message) {
        const encoded = message.serializeBinary()
        return Buffer.from([
            0,
            ...varuint_to_bytes(encoded.length),
            ...varuint_to_bytes(message.constructor.id),
            ...encoded,
        ]);
    }

    deserialize(buffer) {
        if (buffer.length < 3) return null;

        let offset = 0;
        const next = () => {
            if (offset >= buffer.length)
                return null;
            return buffer[offset++];
        };
        const t = next();
        if (t !== 0) {
            if(t === 1) throw new Error('Bad format: Encryption expected');
            throw new Error(`Bad format. Expected 0 at the begin`);
        }

        const messageLength = recv_varuint(next);
        if (messageLength === null)
            return null;
        const messageId = recv_varuint(next);
        if (messageId === null)
            return null;
        if (messageLength + offset > buffer.length)
            return null;

        const length = messageLength + offset;
        const message = this.buildMessage(messageId, buffer.subarray(offset, length));
        return { message, length };
    }

    onData(data) {
        this.emit("data", data);
        this.buffer = Buffer.concat([this.buffer, data]);
        let frame;
        try {
            while ((frame = this.deserialize(this.buffer))) {
                this.buffer = this.buffer.slice(frame.length);
                if (frame.message) this.emit("message", frame.message);
            }
        } catch (e) {
            this.emit("error", e);
            this.emit("unhandledData", data);
        }
    }

    onConnect() {
        this.emit("connect");
    }

    sendMessage(message) {
        this.socket.write(this.serialize(message));
    }
}

module.exports = PlaintextFrameHelper;
