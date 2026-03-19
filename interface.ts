// Interfaces-> allows us to define the structure of an object, including its properties and methods
interface Characther {
    name: string;
    age : number;
    speak():void;
}

const hero : Characther={
    name : "Aarav",
    age: 30,
    speak() {
        console.log("FOR JUSTICE !"); 
    }
}

// type aliases-> allows us to create custom types that can be reused throughout our codebase

type shootTime = "Day" | "Night" | "Morning";
type genre = "Action" | "Comedy" | "Drama";
type budget = number;

let movieShootTime: shootTime = "Morning";
let movieGenre: genre = "Action";  
let movieBudget: budget = 5000000;

// Union and Intersection Types-> allows us to combine multiple types into one

type actor = {act():void};
type stuntPerformer = {stunt():void};

type stuntActor = actor & stuntPerformer;

const person: stuntActor = {
    act() {
        console.log("Acting in progress...");
    },
    stunt() {
        console.log("performs BackFlip...");
        
    },
}

type extra={role :"villain" | "sidekick" | "hero"};
let e : extra = {
    role : "villain"
}
console.log(e.role);

// function signatures-> allows us to define the types of parameters and return values for functions

interface scence{
    description: string;
    duration: number;
    shoot():void;
}

interface actionScene extends scence{
    stunts: string[];
}

const chaseScene: actionScene = {
    description: "A high-speed car chase through the city",
    duration: 120,
    shoot() {
        console.log("Shooting the chase scene...");
    },
    stunts: ["car flips", "jumps", "explosions"],
}