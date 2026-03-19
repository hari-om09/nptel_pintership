/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Advanced Types in TypeScript
 * Description: Demonstrates union, intersection, mapped, conditional,
 * and utility types to handle dynamic library member roles and activity reports.
 */
/* Function using union type with type narrowing */
function displayLibraryPersonProfile(person) {
    if ("booksRead" in person) {
        console.log("Member Profile: Has completed reading ".concat(person.booksRead, " books from our collection"));
    }
    else if ("booksManaged" in person) {
        console.log("Librarian Profile: Manages and catalogues ".concat(person.booksManaged, " books in library inventory"));
    }
    else {
        console.log("Administrator Profile: System access level is '".concat(person.accessLevel, "' with full control privileges"));
    }
}
/* ---------- EXECUTION - LIBRARY EXAMPLES ---------- */
var regularMember = {
    memberId: "M001",
    booksRead: 12,
};
var libraryTeamMember = {
    memberId: "M002",
    booksRead: 8,
    booksManaged: 450,
};
console.log("=== Library Member Profiles ===");
displayLibraryPersonProfile(regularMember);
displayLibraryPersonProfile(libraryTeamMember);
/* Mapped type example - Track member reading progress */
var memberCurrentProgress = {
    "The Hobbit": "completed",
    "1984": "reading",
    "Atomic Habits": "not-started",
};
console.log("\n=== Current Reading Progress for Member M003 ===");
console.log(memberCurrentProgress);
/* Utility types example - Create member activity reports */
var draftMemberReport = {
    memberName: "Rahul Kumar",
    // Other fields remain optional during initial draft phase
};
var finalMemberReport = {
    memberName: "Priya Singh",
    booksReadCount: 15,
    activitySummary: "Highly active reader with consistent monthly borrowing pattern - Recommended for book club membership",
};
console.log("\n=== Member Activity Reports ===");
console.log("Draft Status Report:", draftMemberReport);
console.log("\nFinalized Monthly Report:", finalMemberReport);
