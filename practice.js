var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
function getDirection(direction) {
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
// Standard function
function calculateTotal(price, tax) {
    if (tax === void 0) { tax = 0.2; }
    return price + price * tax;
}
// Arrow function
var greet = function (name) {
    console.log("Hello, ".concat(name, "!"));
};
// generics : allow writing code that works with different types while keeping type safety.
function identity(value) {
    return value;
}
function identity2(value) {
    return value;
}
identity2(5);
identity2("om");
function getFirstEle(arr) {
    return arr[0];
}
getFirstEle([1, 2, 3]);
getFirstEle(["a", "b", "c"]);
var userResponse = {
    data: "Alice",
    success: true,
};
// optional vs default parameter 
function gt(name, age) {
    console.log(name, age);
}
gt("Alice");
gt("Alice", 25);
