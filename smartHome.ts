let HomeName : string = "Smart Home";
let totalRooms : number = 5;
let securitySystem : boolean = true;

let maxDevices : number = 20;
let adminEmail : string = "admin@home.in";

interface smartDevice {
    id: string;
    name: string;
    room: string;
    isOnline: boolean;
}

interface smartLight extends smartDevice {
    brightness: number;
    color: string;
}

interface smartThermostat extends smartDevice {
    temperature: number;
    mode: "cooling" | "heating" | "auto";
}

type sensorStatus = "active" | "inactive" | "error";

type baseSensor = {
    id: string;
    type: string;
    batteryLevel: number;
}

type motionSensor = baseSensor & {
    motionDetected: boolean;
    status: sensorStatus;
}

type deviceCategory = smartLight | smartThermostat | motionSensor;

function toggleDeviceStatus(device : smartDevice,online:boolean): smartDevice{
    return {...device, isOnline: online};
}

type deviceSummaryFn = (device: deviceCategory) => string;

const getDeviceSummary: deviceSummaryFn = (device) => {
    const id = "id" in device ? device.id : "N/A";
    const room = "room" in device ? device.room : "N/A";
    const status = "status" in device ? device.status : "N/A";

    if (status !== "N/A") {
        return `sensor ${id} located in ${room} is currently ${status}.`;
    }
    
    return `Device ${device.name} in room ${device.room} is currently ${device.isOnline ? "online" : "offline"}.`;
}

function updateSensorStatus(sensor: motionSensor, status: sensorStatus): motionSensor{
    return {...sensor, status: status};
}

const livingRoomLight: smartLight = {
    id: "light1",
    name: "Living Room Light",
    room: "Living Room",
    isOnline: true,
    brightness: 75,
    color: "Warm White"
}

const homeThermostat: smartThermostat = {
    id: "thermo1",
    name: "Home Thermostat",
    room: "Hallway",
    isOnline: true,
    temperature: 22,
    mode: "auto"
}

const mainMotionSensor: motionSensor = {
    id: "sensor1",
    type: "motion",
    batteryLevel: 85,
    motionDetected: false,
    status: "active"
}

const upddateThermostat = toggleDeviceStatus(homeThermostat, true) as smartThermostat;

const updatedSensor = updateSensorStatus(mainMotionSensor, "inactive")as motionSensor;
console.log(getDeviceSummary({device: livingRoomLight}));
console.log(getDeviceSummary({device: mainMotionSensor}));  
