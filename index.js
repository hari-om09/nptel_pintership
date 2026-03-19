"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var a = "hello world";
var b = 42;
var c = true;
var d = {
    name: "test",
    value: 132
};
// console.log(a);
// console.log(b);
// console.log(c);
function greet() {
    console.log(d);
}
// greet();
function add() {
    while (true) {
        console.log("This function never returns");
    }
}
// add();
var tools = ["hammer", "screwdriver", "wrench"];
// console.log(tools);
var machineStatus = ["operational", 100, true];
//  console.log(machineStatus);
var machineState;
(function (machineState) {
    machineState[machineState["OFF"] = 0] = "OFF";
    machineState[machineState["IDLE"] = 1] = "IDLE";
    machineState[machineState["RUNNING"] = 2] = "RUNNING";
    machineState[machineState["MAINTENANCE"] = 3] = "MAINTENANCE";
})(machineState || (machineState = {}));
var currentState = machineState.RUNNING;
// console.log(currentState);
function announce(message) {
    console.log("Announcement: ".concat(message));
}
announce("Current mode is\": ".concat(currentState));
