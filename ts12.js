/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Mastering Functions in TypeScript
 * Description: Demonstrates typed functions, optional, rest and default
 * parameters, callbacks, recursion, function overloading, and function types.
 */
/* Function with optional parameter */
function displayMember(memberId, memberName, emailAddress) {
    console.log("Member ID: ".concat(memberId, ", Name: ").concat(memberName));
    if (emailAddress) {
        console.log("Contact Email: ".concat(emailAddress));
    }
}
/* Function with rest parameters */
function calculateFines() {
    var fineAmounts = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        fineAmounts[_i] = arguments[_i];
    }
    var totalFinesAmount = 0;
    for (var _a = 0, fineAmounts_1 = fineAmounts; _a < fineAmounts_1.length; _a++) {
        var fineAmount = fineAmounts_1[_a];
        totalFinesAmount += fineAmount;
    }
    return totalFinesAmount;
}
/* Function with default parameter */
function membershipFee(baseAmount, discountRate) {
    if (discountRate === void 0) { discountRate = 0.1; }
    return baseAmount - baseAmount * discountRate;
}
/* Higher-order function using callback */
function gv(visitorName, greetingFormatter) {
    greetingFormatter(visitorName); // Calls the provided greeting function
}
/* Arrow function as callback */
var vipMemberGreeting = function (memberName) {
    console.log("Welcome back, VIP member ".concat(memberName, "! Enjoy your exclusive privileges."));
};
/* Recursive function */
function calculateFactorial(number) {
    if (number <= 1)
        return 1; // Base case
    return number * calculateFactorial(number - 1);
}
function generateLibraryReport(bookRecords, outputFormat) {
    if (outputFormat === "detailed") {
        return JSON.stringify(bookRecords, null, 2);
    }
    return bookRecords.map(function (record) { return record.toString(); }).join("\n");
}
var standardGreeting = function (memberName) {
    console.log("Hello ".concat(memberName, ", welcome to our library. Feel free to browse our collection."));
};
/* Execution - Library Examples */
// Example 1: Display member profiles
displayMember(1001, "Amit Kumar");
displayMember(1002, "Priya Sharma", "priya123@gmail.com");
// Example 2: Calculate accumulated library fines
console.log("Total Library Fines Due:", calculateFines(50, 75, 25.5));
// Example 3: Calculate membership fees with and without discount
console.log("Standard Annual Fee:", membershipFee(500));
console.log("Annual Fee with 20% Discount:", membershipFee(500, 0.2));
// Example 4: Different greeting styles for visitors
gv("Rohit", vipMemberGreeting);
gv("Neha", standardGreeting);
// Example 5: Calculate factorial (useful for permutation calculations)
console.log("Factorial of 5:", calculateFactorial(5));
// Example 6: Generate library inventory reports in different formats
var libraryInventory = [
    { title: "The Hobbit", author: "J.R.R. Tolkien", copies: 3 },
    { title: "1984", author: "George Orwell", copies: 5 },
];
console.log("Simple Report:\n", generateLibraryReport(libraryInventory));
console.log("\nDetailed Report:\n", generateLibraryReport(libraryInventory, "detailed"));
