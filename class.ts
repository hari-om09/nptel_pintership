class robot {
  public name: string;
  private batteryLevel: number = 100;
  protected serialNumber: string ;
  constructor(name: string,serialNumber:string) {
    this.name = name;
    this.serialNumber = serialNumber;
  }
  greet() {
    console.log(`Hello, I am ${this.name}`);
  }

  public showStatuus(){
    console.log(`Battery Level: ${this.batteryLevel}%`);
  }
}

const r1 = new robot("Robo1","SN12345");
// r1.greet();
// r1.showStatuus();

// r1.batteryLevel = 80; // Error: Property 'batteryLevel' is private and only accessible within class 'robot'.
// console.log(r1.serialNumber); // Error: Property 'serialNumber' is protected and only accessible within class 'robot' and its subclasses.

class SecurityRobot extends robot {
    patrol(){
        console.log(`${this.name} is patroling using serail Number ${this.serialNumber}`); 
    }
}

const sec = new SecurityRobot("SecBot","SN54321");
// sec.showStatuus();
// sec.patrol();

abstract class LabRobot {
    abstract performTask(): void;
    diagnose() {
        console.log("Diagnosing...");
    }
}

class CleaningRobot extends LabRobot {
    performTask() {
        console.log("Performing cleaning task...");
    }
}

const c1 = new  CleaningRobot();
c1.diagnose();
c1.performTask();

// GENERIC CLASSES-> allows us to create classes that can work with different types of data while maintaining type safety

function storeInLocker<T>(item: T): T {
    return item;
}

let tool = storeInLocker<string>("Hammer");
let cell = storeInLocker<number>(12345);


