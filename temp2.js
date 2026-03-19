"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var isDoorLocked = false;
var tools = ["hammer", "screwdriver", "wrench"];
var machineState;
(function (machineState) {
    machineState[machineState["OFF"] = 0] = "OFF";
    machineState[machineState["IDLE"] = 1] = "IDLE";
    machineState[machineState["RUNNING"] = 2] = "RUNNING";
    machineState[machineState["MAINTENANCE"] = 3] = "MAINTENANCE";
})(machineState || (machineState = {}));
var currentState = machineState.RUNNING;
function announce(message) {
    console.log("Announcement: ".concat(message));
}
announce("Current mode is\": ".concat(currentState));
