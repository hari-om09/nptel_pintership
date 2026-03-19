enum Direction {
  Up,
  Down,
  Left,
  Right,
}
function getDirection(direction: Direction) {
  switch (direction) {
    case Direction.Up:
      console.log("Moving up..");
      break;

    case Direction.Down:
      console.log("moving down...");
      break;
  }
}
getDirection(Direction.Up);
getDirection(Direction.Down);

// Interface (Extensibility)
interface User {
  id: number;
  name: string;
  email?: string; // Optional property
}

function gr(name : string , age?: number){
    console.log(name,age);
}
gr("om",19);
gr("om");

// Extending an interface
interface Admin extends User {
  role: string;
}

// Type (Unions & Intersections)
type Status = "pending" | "approved" | "rejected"; // Union
type UserResponse = User & { status: Status }; // Intersection

// Standard function
function calculateTotal(price: number, tax: number = 0.2): number {
  return price + price * tax;
}

// Arrow function
const greet = (name: string): void => {
  console.log(`Hello, ${name}!`);
};

// generics : allow writing code that works with different types while keeping type safety.

function identity(value: number): number {
  return value;
}

function identity2<T>(value: T): T {
  return value;
}
identity2<number>(5);
identity2<string>("om");

class GenericRating<T>{
  private ratingRecords :T[] =[];

  addRating(rating : T): void{
    this.ratingRecords.push(rating);
  }

  getAllRating():T[]{
    return [...this.ratingRecords];
  }
}

function getFirstEle<T>(arr: T[]): T {
  return arr[0];
}
getFirstEle<number>([1, 2, 3]);
getFirstEle<string>(["a", "b", "c"]);

interface ApiResponse<T> {
  data: T;
  success: boolean;
}

let userResponse: ApiResponse<string> = {
  data: "Alice",
  success: true,
};
// optional vs default parameter
function gt(name: string, age?: number) {
  console.log(name, age);
}

gt("Alice");
gt("Alice", 25);

function gt2(name: string, age: number = 18) {
  console.log(name, age);
}

gt2("Alice");
gt2("Alice", 25);

// rest parameter -> accepts multiple values 
function CalcFine(...fines:number[]):number{
  let totalFine =0;
  for(let fine of fines){
    totalFine+=fine;
  }
  return totalFine;
}

console.log(CalcFine(1,2,3,4));


// call back func
function greetVisitor(name: string, callback: (name: string) => void): void {
  callback(name);
}

