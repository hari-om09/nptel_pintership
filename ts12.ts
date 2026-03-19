/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Mastering Functions in TypeScript
 * Description: Demonstrates typed functions, optional, rest and default
 * parameters, callbacks, recursion, function overloading, and function types.
 */

/* Function with optional parameter */
function displayMember(
  memberId: number,
  memberName: string,
  emailAddress?: string,
): void {
  console.log(`Member ID: ${memberId}, Name: ${memberName}`);
  if (emailAddress) {
    console.log(`Contact Email: ${emailAddress}`);
  }
}

/* Function with rest parameters */
function calculateFines(...fineAmounts: number[]): number {
  let totalFinesAmount = 0;
  for (const fineAmount of fineAmounts) {
    totalFinesAmount += fineAmount;
  }
  return totalFinesAmount;
}

/* Function with default parameter */
function membershipFee(baseAmount: number, discountRate: number = 0.1): number {
  return baseAmount - baseAmount * discountRate;
}

/* Higher-order function using callback */
function gv(
  visitorName: string,
  greetingFormatter: (name: string) => void,
): void {
  greetingFormatter(visitorName); // Calls the provided greeting function
}

/* Arrow function as callback */
const vipMemberGreeting = (memberName: string): void => {
  console.log(
    `Welcome back, VIP member ${memberName}! Enjoy your exclusive privileges.`,
  );
};

/* Recursive function */
function calculateFactorial(number: number): number {
  if (number <= 1) return 1; // Base case
  return number * calculateFactorial(number - 1);
}

/* Function overloading */
function generateLibraryReport(bookRecords: object[]): string;
function generateLibraryReport(
  bookRecords: object[],
  outputFormat: "detailed",
): string;
function generateLibraryReport(
  bookRecords: object[],
  outputFormat?: "detailed",
): string {
  if (outputFormat === "detailed") {
    return JSON.stringify(bookRecords, null, 2);
  }
  return bookRecords.map((record) => record.toString()).join("\n");
}

/* Function type alias */
type GreetingFunction = (memberName: string) => void;

const standardGreeting: GreetingFunction = (memberName) => {
  console.log(
    `Hello ${memberName}, welcome to our library. Feel free to browse our collection.`,
  );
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
const libraryInventory = [
  { title: "The Hobbit", author: "J.R.R. Tolkien", copies: 3 },
  { title: "1984", author: "George Orwell", copies: 5 },
];
console.log("Simple Report:\n", generateLibraryReport(libraryInventory));
console.log(
  "\nDetailed Report:\n",
  generateLibraryReport(libraryInventory, "detailed"),
);
