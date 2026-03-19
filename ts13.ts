/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Optional and Default Parameters in TypeScript
 * Description: Demonstrates the use of optional (?) and default (=) parameters
 * to handle missing or undefined values safely in a library management system.
 */

/* Function with optional parameter */
function displayMemberInfo(memberName: string, membershipYears?: number): void {
  // Check if optional parameter is provided
  if (typeof membershipYears === "number") {
    console.log(
      `Member: ${memberName} | Membership Duration: ${membershipYears} years`,
    );
  } else {
    console.log(`Member: ${memberName} | Membership Duration: Not Specified`);
  }
}

/* Function with default parameter */
function calculateMembershipFee(
  baseAmount: number,
  discountRate: number = 0.1,
): number {
  // Uses default discount if not provided
  const discountedAmount = baseAmount * discountRate;
  return baseAmount - discountedAmount;
}

/* Execution - Library Member Examples */

// Example 1: Display member information without membership years
displayMemberInfo("Rahul Sharma");

// Example 2: Display member information with membership years
displayMemberInfo("Priya Singh", 5);

// Example 3: Calculate annual subscription fee with default discount
console.log("Standard Annual Fee:", calculateMembershipFee(500));

// Example 4: Calculate annual subscription fee with custom discount
console.log(
  "Annual Fee with Premium Discount (20%):",
  calculateMembershipFee(500, 0.2),
);

// Additional Examples
displayMemberInfo("Amit Patel", 3);
displayMemberInfo("Neha Gupta");

console.log(
  "Student Membership Fee (5% discount):",
  calculateMembershipFee(300, 0.05),
);
console.log(
  "Corporate Bulk Membership (25% discount):",
  calculateMembershipFee(1000, 0.25),
);
