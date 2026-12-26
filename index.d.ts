declare module "@2colors/esphome-native-api" {
    export type HelloResponse = {
        apiVersionMajor: number;
        apiVersionMinor: number;
        serverInfo: string;
        name: string;
    };

    export type AuthenticationResponse = {
        invalidPassword: boolean;
    };

    export type DeviceInfoResponse = {
        usesPassword: boolean;
        name: string;
        macAddress: string;
        esphomeVersion: string;
        compilationTime: string;
        model: string;
        hasDeepSleep: boolean;
        projectName: string;
        projectVersion: string;
        webserverPort: number;
        legacyBluetoothProxyVersion: number;
        bluetoothProxyFeatureFlags: number;
        manufacturer: string;
        friendlyName: string;
        voiceAssistantVersion: number;
        suggestedArea: string;
    };

    export type GetTimeResponse = { epochSeconds: number };

    export enum EntityCategory {
        None = 0,
        Config = 1,
        Diagnostic = 2,
    }

    export type ListEntitiesEntityResponse = {
        objectId: string;
        key: number;
        name: string;
        uniqueId: string;

        disabledByDefault: boolean;
        icon: string;
        entityCategory: EntityCategory;
    };

    export type ListEntitiesBinarySensorResponse =
        ListEntitiesEntityResponse & {
            deviceClass: string;
            isStatusBinarySensor: boolean;
        };

    export type ListEntitiesCoverResponse = ListEntitiesEntityResponse & {
        assumedState: boolean;
        supportsPosition: boolean;
        supportsTilt: boolean;
    };

    export type ListEntitiesFanResponse = ListEntitiesEntityResponse & {
        supportsOscillation: boolean;
        supportsSpeed: boolean;
        supportsDirection: boolean;
        supportedSpeedLevels: number;
    };

    export enum ColorMode {
        Unknown = 0,
        OnOff = 1,
        Brightness = 2,
        White = 3,
        ColorTemperature = 4,
        ColdWarmWhite = 5,
        RGB = 6,
        RGBWhite = 7,
        RGBColorTemperature = 8,
        RGBColdWarmWhite = 9,
    }

    export type ListEntitiesLightResponse = ListEntitiesEntityResponse & {
        supportedColorModesList: ColorMode[];
        minMireds: number;
        maxMireds: number;
        effectsList: string[];
    };

    export enum SensorLastResetType {
        None = 0,
        Never = 1,
        Auto = 2,
    }

    export enum SensorStateClass {
        None = 0,
        Measurement = 1,
        TotalIncreasing = 2,
        Total = 3,
    }

    export type ListEntitiesSensorResponse = ListEntitiesEntityResponse & {
        deviceClass: string;
        unitOfMeasurement: string;
        accuracyDecimals: number;
        forceUpdate: boolean;
        stateClass: SensorStateClass;
        lastResetType: SensorLastResetType;
    };

    export type ListEntitiesSwitchResponse = ListEntitiesEntityResponse & {
        deviceClass: string;
        assumedState: boolean;
    };

    export enum ClimateMode {
        Off = 0,
        HeatCool = 1,
        Cool = 2,
        Heat = 3,
        FanOnly = 4,
        Dry = 5,
        Auto = 6,
    }

    export enum ClimateFanMode {
        On = 0,
        Off = 1,
        Auto = 2,
        Low = 3,
        Medium = 4,
        High = 5,
        Middle = 6,
        Focus = 7,
        Diffuse = 8,
        Quiet = 9,
    }

    export enum ClimateSwingMode {
        Off = 0,
        Both = 1,
        Vertical = 2,
        Horizontal = 3,
    }

    export enum ClimatePreset {
        None = 0,
        Home = 1,
        Away = 2,
        Boost = 3,
        Comfort = 4,
        Eco = 5,
        Sleep = 6,
        Activity = 7,
    }

    export type ListEntitiesClimateResponse = ListEntitiesEntityResponse & {
        supportsCurrentTemperature: boolean;
        supportsTwoPointTargetTemperature: boolean;
        supportedModesList: ClimateMode[];
        visualMinTemperature: number;
        visualMaxTemperature: number;
        visualTemperatureStep: number;
        supportsAction: boolean;
        supportedFanModesList: ClimateFanMode[];
        supportedSwingModesList: ClimateSwingMode[];
        supportedCustomFanModesList: string[];
        supportedPresetsList: ClimatePreset[];
        supportedCustomPresetsList: string[];
    };

    export enum NumberMode {
        Auto = 0,
        Box = 1,
        Slider = 2,
    }

    export type ListEntitiesNumberResponse = ListEntitiesEntityResponse & {
        minValue: number;
        maxValue: number;
        step: number;
        unitOfMeasurement: string;
        mode: NumberMode;
        deviceClass: string;
    };

    export type ListEntitiesSelectResponse = ListEntitiesEntityResponse & {
        optionsList: string[];
    };

    export type ListEntitiesSirenResponse = ListEntitiesEntityResponse & {
        tonesList: string[];
        supportsDuration: boolean;
        supportsVolume: boolean;
    };

    export type ListEntitiesLockResponse = ListEntitiesEntityResponse & {
        assumedState: boolean;
        supportsOpen: boolean;
        requiresCode: boolean;
        codeFormat: string;
    };

    export type ListEntitiesButtonResponse = ListEntitiesEntityResponse & {
        deviceClass: string;
    };

    export type ListEntitiesMediaPlayerResponse = ListEntitiesEntityResponse & {
        supportsPause: boolean;
    };

    export enum TextMode {
        Text = 0,
        Password = 1,
    }

    export type ListEntitiesTextResponse = ListEntitiesEntityResponse & {
        minLength: number;
        maxLength: number;
        pattern: string;
        mode: TextMode;
    };

    export type ListEntitiesDateResponse = ListEntitiesEntityResponse;

    export type ListEntitiesTimeResponse = ListEntitiesEntityResponse;

    export type ListEntitiesDateTimeResponse = ListEntitiesEntityResponse;

    export type ListEntitiesValveResponse = ListEntitiesEntityResponse & {
        deviceClass: string;
        assumedState: boolean;
        supportsPosition: boolean;
        supportsStop: boolean;
    };

    export type ListEntitiesEventResponse = ListEntitiesEntityResponse & {
        deviceClass: string;
        eventTypesList: string[];
    };

    export type ListEntitiesUpdateResponse = ListEntitiesEntityResponse & {
        deviceClass: string;
    };

    export enum ServiceArgType {
        Bool = 0,
        Int = 1,
        Float = 2,
        String = 3,
        BoolArray = 4,
        IntArray = 5,
        FloatArray = 6,
        StringArray = 7,
    }

    export type ListEntitiesServicesArgument = {
        name: string;
        type: ServiceArgType;
    };

    export type ListEntitiesServicesResponse = {
        name: string;
        key: number;
        argsList: ListEntitiesServicesArgument[];
    };

    export type ExecuteServiceArgument =
        | { type: ServiceArgType.Bool; value: boolean }
        | { type: ServiceArgType.Int; value: number }
        | { type: ServiceArgType.Float; value: number }
        | { type: ServiceArgType.String; value: string }
        | { type: ServiceArgType.BoolArray; value: boolean[] }
        | { type: ServiceArgType.IntArray; value: number[] }
        | { type: ServiceArgType.FloatArray; value: number[] }
        | { type: ServiceArgType.StringArray; value: string[] };

    export type ExecuteServiceCommandData = {
        key: number;
        args?: ExecuteServiceArgument[];
    };

    type Components =
        | "BinarySensor"
        | "Cover"
        | "Fan"
        | "Light"
        | "Sensor"
        | "Switch"
        | "TextSensor"
        | "Camera"
        | "Climate"
        | "Number"
        | "Select"
        | "Siren"
        | "Lock"
        | "Button"
        | "MediaPlayer"
        | "Text"
        | "Date"
        | "Time"
        | "DateTime"
        | "Valve"
        | "Event"
        | "Update"
        | "Services";

    type Entities =
        | ListEntitiesEntityResponse
        | ListEntitiesBinarySensorResponse
        | ListEntitiesCoverResponse
        | ListEntitiesFanResponse
        | ListEntitiesLightResponse
        | ListEntitiesSensorResponse
        | ListEntitiesSwitchResponse
        | ListEntitiesClimateResponse
        | ListEntitiesNumberResponse
        | ListEntitiesSelectResponse
        | ListEntitiesSirenResponse
        | ListEntitiesLockResponse
        | ListEntitiesButtonResponse
        | ListEntitiesMediaPlayerResponse
        | ListEntitiesTextResponse
        | ListEntitiesDateResponse
        | ListEntitiesTimeResponse
        | ListEntitiesDateTimeResponse
        | ListEntitiesValveResponse
        | ListEntitiesEventResponse
        | ListEntitiesUpdateResponse
        | ListEntitiesServicesResponse;

    export type EntityList = {
        component: Components;
        entity: Entities;
    }[];

    export enum LogLevel {
        None = 0,
        Error = 1,
        Warn = 2,
        Info = 3,
        Config = 4,
        Debug = 5,
        Verbose = 6,
        VeryVerbose = 7,
    }

    export type SubscribeLogsResponse = {
        level: number;
        message: string;
        sendFailed: boolean;
    };

    export type BluetoothServiceData = {
        uuid: string;
        legacyDataList: Uint8Array;
        data: string;
    };

    export type BluetoothLEAdvertisementResponse = {
        address: number;
        name: string;
        rssi: number;
        serviceUuidsList: string[];
        serviceDataList: BluetoothServiceData[];
        manufacturerDataList: BluetoothServiceData[];
        addressType: number;
    };

    export type BluetoothLERawAdvertisementsResponse = {
        address: number;
        rssi: number;
        addressType: number;
        data: string;
    };

    export type BluetoothDeviceConnectionResponse = {
        address: number;
        connected: boolean;
        mtu: number;
        error: number;
    };

    export type BluetoothDevicePairingResponse = {
        address: number;
        paired: boolean;
        error: number;
    };

    export type BluetoothDeviceUnpairingResponse = {
        address: number;
        success: boolean;
        error: number;
    };

    export type BluetoothGATTCharacteristicDescriptor = {
        uuid: string;
        handle: number;
    };
    export type BluetoothGATTCharacteristic = {
        uuid: string;
        handle: number;
        properties: number;
        descriptorsList: BluetoothGATTCharacteristicDescriptor[];
    };
    export type BluetoothGATTService = {
        uuid: string;
        handle: number;
        characteristicsList: BluetoothGATTCharacteristic[];
    };
    export type BluetoothGATTGetServicesResponse = {
        address: number;
        servicesList: BluetoothGATTService[];
    };

    export type BluetoothGATTReadResponse = {
        address: number;
        handle: number;
        data: string;
    };
    export type BluetoothGATTWriteResponse = {
        address: number;
        handle: number;
    };

    export type BluetoothGATTNotifyResponse = {
        address: number;
        handle: number;
    }

    export type BluetoothGATTNotifyDataResponse = BluetoothGATTNotifyResponse & {
        data: string;
    };

    export type CommandData = {
        key: number;
    };
    export type ClimateCommandData = CommandData & {
        mode?: ClimateMode;
        targetTemperature?: number;
        targetTemperatureLow?: number;
        targetTemperatureHigh?: number;
        legacyAway?: boolean;
        fanMode?: ClimateFanMode;
        swingMode?: ClimateSwingMode;
        customFanMode?: string;
        preset?: ClimatePreset;
        customPreset?: string;
    };
    export enum LegacyCoverCommand {
        LEGACY_COVER_COMMAND_OPEN = 0,
        LEGACY_COVER_COMMAND_CLOSE = 1,
        LEGACY_COVER_COMMAND_STOP = 2
    }
    export type CoverCommandData = CommandData & {
        legacyCommand?: LegacyCoverCommand;
        position?: number;
        tilt?: number;
        stop?: boolean;
    };
    export enum FanDirection {
        Forward = 0,
        Reverse = 1,
    }
    export type FanCommandData = CommandData & {
        state?: boolean;
        oscillating?: boolean;
        direction?: FanDirection;
        speedLevel?: number;
    };
    export type LightCommandData = CommandData & {
        state?: boolean;
        brightness?: number;
        colorMode?: number;
        colorBrightness?: number;
        red?: number;
        green?: number;
        blue?: number;
        white?: number;
        colorTemperature?: number;
        coldWhite?: number;
        warmWhite?: number;
        transitionLength?: number;
        flashLength?: number;
        effect?: string;
    };
    export enum LockCommand {
        Unlock = 0,
        Lock = 1,
        Open = 2,
    }
    export type LockCommandData = CommandData & {
        command: LockCommand;
        code?: string;
    };
    export type NumberCommandData = CommandData & {
        state: number;
    };
    export type SelectCommandData = CommandData & {
        state: string;
    };
    export type SirenCommandData = CommandData & {
        state?: boolean;
        tone?: string;
        duration?: number;
        volume?: number;
    };
    export type SwitchCommandData = CommandData & {
        state: boolean;
    };
    export enum MediaPlayerCommand {
        Play = 0,
        Pause = 1,
        Stop = 2,
        Mute = 3,
        Unmute = 4,
    }
    export type MediaPlayerCommandData = CommandData & {
        command: MediaPlayerCommand;
        volume: number;
        mediaUrl: string;
    };
    export type TextCommandData = CommandData & {
        state: string;
    };
    export type DateCommandData = CommandData & {
        year: number;
        month: number;
        day: number;
        deviceId?: number;
    };
    export type TimeCommandData = CommandData & {
        hour: number;
        minute: number;
        second?: number;
        deviceId?: number;
    };
    export type DateTimeCommandData = CommandData & {
        epochSeconds: number;
        deviceId?: number;
    };
    export type ValveCommandData = CommandData & {
        position?: number;
        stop?: boolean;
        deviceId?: number;
    };
    export enum UpdateCommand {
        None = 0,
        Update = 1,
        Check = 2,
    }
    export type UpdateCommandData = CommandData & {
        command: UpdateCommand;
        deviceId?: number;
    };

    export type ConnectionConfig = {
        host: string;
        port?: number;
        password?: string;
        encryptionKey?: string;
        expectedServerName?: string;
        clientInfo?: string;
        reconnect?: boolean;
        reconnectInterval?: number;
        pingInterval?: number;
        pingAttempts?: number;
    }

    export type ClientConfig = ConnectionConfig & {
        clearSession?: boolean;
        initializeDeviceInfo?: boolean;
        initializeListEntities?: boolean;
        initializeSubscribeStates?: boolean;
        initializeSubscribeLogs?: boolean;
        initializeSubscribeBLEAdvertisements?: boolean;
    }

    export class Client {
        constructor(config: ClientConfig);

        connection: Connection;

        on(
            event: "error",
            listener: (error: any) => void
        ): this;
        on(
            event: "ble",
            listener: (message: BluetoothLEAdvertisementResponse) => void
        ): this;
    }

    export class Connection {
        constructor(config: ConnectionConfig);

        host: string;
        port: number;
        clientInfo: string;
        password: string;
        reconnect: boolean;
        reconnectInterval: number;
        pingInterval: number;
        pingAttempts: number;
        pingCount: number;

        set connected(value: boolean);
        get connected(): boolean;

        set authorized(value: boolean);
        get authorized(): boolean;

        connect(): void;
        disconnect(): void;

        helloService(clientInfo: string): Promise<HelloResponse>;
        connectService(password: string): Promise<AuthenticationResponse>;
        disconnectService(): Promise<void>;
        pingService(): Promise<void>;
        deviceInfoService(): Promise<DeviceInfoResponse>;
        getTimeService(): Promise<GetTimeResponse>;
        listEntitiesService(): Promise<EntityList>;
        subscribeLogsService(level?: LogLevel, dumpConfig?: boolean): void;

        buttonCommandService(data: CommandData): void;
        climateCommandService(data: ClimateCommandData): void;
        coverCommandService(data: CoverCommandData): void;
        fanCommandService(data: FanCommandData): void;
        lightCommandService(data: LightCommandData): void;
        lockCommandService(data: LockCommandData): void;
        numberCommandService(data: NumberCommandData): void;
        selectCommandService(data: SelectCommandData): void;
        sirenCommandService(data: SirenCommandData): void;
        switchCommandService(data: SwitchCommandData): void;
        mediaPlayerCommandService(data: MediaPlayerCommandData): void;
        textCommandService(data: TextCommandData): void;
        dateCommandService(data: DateCommandData): void;
        timeCommandService(data: TimeCommandData): void;
        dateTimeCommandService(data: DateTimeCommandData): void;
        valveCommandService(data: ValveCommandData): void;
        updateCommandService(data: UpdateCommandData): void;
        executeServiceService(data: ExecuteServiceCommandData): void;

        subscribeBluetoothAdvertisementService(): void;
        unsubscribeBluetoothAdvertisementService(): void;
        connectBluetoothDeviceService(
            address: number,
            addressType?: number,
            useCache?: boolean
        ): Promise<BluetoothDeviceConnectionResponse>;
        disconnectBluetoothDeviceService(
            address: number
        ): Promise<BluetoothDeviceConnectionResponse>;
        pairBluetoothDeviceService(
            address: number
        ): Promise<BluetoothDevicePairingResponse>;
        unpairBluetoothDeviceService(
            address: number
        ): Promise<BluetoothDeviceUnpairingResponse>;
        listBluetoothGATTServicesService(
            address: number
        ): Promise<BluetoothGATTGetServicesResponse>;

        readBluetoothGATTCharacteristicService(
            address: number,
            handle: number
        ): Promise<BluetoothGATTReadResponse>;
        writeBluetoothGATTCharacteristicService(
            address: number,
            handle: number,
            value: Uint8Array,
            response?: boolean
        ): Promise<BluetoothGATTWriteResponse>;
        notifyBluetoothGATTCharacteristicService(
            address: number,
            handle: number
        ): Promise<BluetoothGATTNotifyResponse>;

        readBluetoothGATTDescriptorService(
            address: number,
            handle: number
        ): Promise<BluetoothGATTReadResponse>;
        writeBluetoothGATTDescriptorService(
            address: number,
            handle: number,
            value: Uint8Array
        ): Promise<void>;

        once(event: "error", listener: (error: any) => void): this;
        once(event: "authorized", listener: () => void): this;

        // listEntitiesService Events
        on(
            event: "message.ListEntitiesBinarySensorResponse",
            listener: (message: ListEntitiesBinarySensorResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesBinarySensorResponse",
            listener: (message: ListEntitiesBinarySensorResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesCoverResponse",
            listener: (message: ListEntitiesCoverResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesCoverResponse",
            listener: (message: ListEntitiesCoverResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesFanResponse",
            listener: (message: ListEntitiesFanResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesFanResponse",
            listener: (message: ListEntitiesFanResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesLightResponse",
            listener: (message: ListEntitiesLightResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesLightResponse",
            listener: (message: ListEntitiesLightResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesSensorResponse",
            listener: (message: ListEntitiesSensorResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesSensorResponse",
            listener: (message: ListEntitiesSensorResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesSwitchResponse",
            listener: (message: ListEntitiesSwitchResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesSwitchResponse",
            listener: (message: ListEntitiesSwitchResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesTextSensorResponse",
            listener: (message: ListEntitiesEntityResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesTextSensorResponse",
            listener: (message: ListEntitiesEntityResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesCameraResponse",
            listener: (message: ListEntitiesEntityResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesCameraResponse",
            listener: (message: ListEntitiesEntityResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesClimateResponse",
            listener: (message: ListEntitiesClimateResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesClimateResponse",
            listener: (message: ListEntitiesClimateResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesNumberResponse",
            listener: (message: ListEntitiesNumberResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesNumberResponse",
            listener: (message: ListEntitiesNumberResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesSelectResponse",
            listener: (message: ListEntitiesSelectResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesSelectResponse",
            listener: (message: ListEntitiesSelectResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesSirenResponse",
            listener: (message: ListEntitiesSirenResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesSirenResponse",
            listener: (message: ListEntitiesSirenResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesLockResponse",
            listener: (message: ListEntitiesLockResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesLockResponse",
            listener: (message: ListEntitiesLockResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesButtonResponse",
            listener: (message: ListEntitiesButtonResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesButtonResponse",
            listener: (message: ListEntitiesButtonResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesMediaPlayerResponse",
            listener: (message: ListEntitiesMediaPlayerResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesMediaPlayerResponse",
            listener: (message: ListEntitiesMediaPlayerResponse) => void
        ): this;

        // subscribeLogsService events
        on(
            event: "message.SubscribeLogsResponse",
            listener: (message: SubscribeLogsResponse) => void
        ): this;
        off(
            event: "message.SubscribeLogsResponse",
            listener: (message: SubscribeLogsResponse) => void
        ): this;

        // subscribeBluetoothAdvertisementService events
        on(
            event: "message.BluetoothLEAdvertisementResponse",
            listener: (message: BluetoothLEAdvertisementResponse) => void
        ): this;
        off(
            event: "message.BluetoothLEAdvertisementResponse",
            listener: (message: BluetoothLEAdvertisementResponse) => void
        ): this;
        on(
            event: "message.BluetoothLERawAdvertisementsResponse",
            listener: (message: BluetoothLERawAdvertisementsResponse) => void
        ): this;
        off(
            event: "message.BluetoothLERawAdvertisementsResponse",
            listener: (message: BluetoothLERawAdvertisementsResponse) => void
        ): this;

        // notifyBluetoothGATTCharacteristicService events
        on(
            event: "message.BluetoothGATTNotifyDataResponse",
            listener: (message: BluetoothGATTNotifyDataResponse) => void
        ): this;
        off(
            event: "message.BluetoothGATTNotifyDataResponse",
            listener: (message: BluetoothGATTNotifyDataResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesTextResponse",
            listener: (message: ListEntitiesTextResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesTextResponse",
            listener: (message: ListEntitiesTextResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesDateResponse",
            listener: (message: ListEntitiesDateResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesDateResponse",
            listener: (message: ListEntitiesDateResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesTimeResponse",
            listener: (message: ListEntitiesTimeResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesTimeResponse",
            listener: (message: ListEntitiesTimeResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesDateTimeResponse",
            listener: (message: ListEntitiesDateTimeResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesDateTimeResponse",
            listener: (message: ListEntitiesDateTimeResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesValveResponse",
            listener: (message: ListEntitiesValveResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesValveResponse",
            listener: (message: ListEntitiesValveResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesEventResponse",
            listener: (message: ListEntitiesEventResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesEventResponse",
            listener: (message: ListEntitiesEventResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesUpdateResponse",
            listener: (message: ListEntitiesUpdateResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesUpdateResponse",
            listener: (message: ListEntitiesUpdateResponse) => void
        ): this;

        on(
            event: "message.ListEntitiesServicesResponse",
            listener: (message: ListEntitiesServicesResponse) => void
        ): this;
        off(
            event: "message.ListEntitiesServicesResponse",
            listener: (message: ListEntitiesServicesResponse) => void
        ): this;

        on(event: string, listener: (...args: any[]) => void): this;
        off(event: string, listener: (...args: any[]) => void): this;
    }

    export type DiscoveryInfo = {
        host: string;
        port: number;
        address: string;
        address6: string;

        // other values that might be returned
        [key: string]: any;
    };

    export type DiscoveryConfig = {
        multicast?: boolean;
        interface?: string;
        port?: number;
        ip?: string;
        ttl?: number;
        loopback?: boolean;
        reuseAddr?: boolean;
        bind?: string;
    }

    export class Discovery {
        constructor(config: DiscoveryConfig);

        run(): void;
        destroy(): void;
        on(event: "info", listener: (info: DiscoveryInfo) => void): this;
    }
}
