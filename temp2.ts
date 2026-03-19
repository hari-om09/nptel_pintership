let isDoorLocked:boolean = false;
let tools: string[] = ["hammer", "screwdriver", "wrench"];

enum machineState {
  OFF,
  IDLE,
  RUNNING,
  MAINTENANCE,
}
let currentState: machineState = machineState.RUNNING;


function announce(message: string): void {
  console.log(`Announcement: ${message}`);
}

announce(`Current mode is": ${currentState}`);

export {};
