var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var robot = /** @class */ (function () {
    function robot(name, serialNumber) {
        this.batteryLevel = 100;
        this.name = name;
        this.serialNumber = serialNumber;
    }
    robot.prototype.greet = function () {
        console.log("Hello, I am ".concat(this.name));
    };
    robot.prototype.showStatuus = function () {
        console.log("Battery Level: ".concat(this.batteryLevel, "%"));
    };
    return robot;
}());
var r1 = new robot("Robo1", "SN12345");
// r1.greet();
// r1.showStatuus();
// r1.batteryLevel = 80; // Error: Property 'batteryLevel' is private and only accessible within class 'robot'.
// console.log(r1.serialNumber); // Error: Property 'serialNumber' is protected and only accessible within class 'robot' and its subclasses.
var SecurityRobot = /** @class */ (function (_super) {
    __extends(SecurityRobot, _super);
    function SecurityRobot() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SecurityRobot.prototype.patrol = function () {
        console.log("".concat(this.name, " is patroling using serail Number ").concat(this.serialNumber));
    };
    return SecurityRobot;
}(robot));
var sec = new SecurityRobot("SecBot", "SN54321");
// sec.showStatuus();
// sec.patrol();
var LabRobot = /** @class */ (function () {
    function LabRobot() {
    }
    LabRobot.prototype.diagnose = function () {
        console.log("Diagnosing...");
    };
    return LabRobot;
}());
var CleaningRobot = /** @class */ (function (_super) {
    __extends(CleaningRobot, _super);
    function CleaningRobot() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    CleaningRobot.prototype.performTask = function () {
        console.log("Performing cleaning task...");
    };
    return CleaningRobot;
}(LabRobot));
var cleaner = new CleaningRobot();
cleaner.diagnose();
cleaner.performTask();
