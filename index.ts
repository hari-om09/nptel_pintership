let a:string = "hello world";
let b:number = 42;
let c:boolean = true;
let d:any ={
    name:"test",
    value: 132
}
// console.log(a);
// console.log(b);
// console.log(c);

function greet():void{
    console.log(d);
}
// greet();

function add():never{
    while(true){
        console.log("This function never returns");
    }
}
// add();

let tools:string[]=["hammer","screwdriver","wrench"];
// console.log(tools);

let machineStatus:[string, number, boolean]=["operational",100,true];
//  console.log(machineStatus);

 enum machineState{
    OFF,IDLE,RUNNING,MAINTENANCE
 }
let currentState : machineState = machineState.RUNNING;

// console.log(currentState);

function announce(message:string):void{
    console.log(`Announcement: ${message}`);
}

announce(`Current mode is": ${currentState}`);

export {};