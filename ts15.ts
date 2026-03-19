/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Advanced Types in TypeScript
 * Description: Demonstrates union, intersection, mapped, conditional,
 * and utility types to handle dynamic library member roles and activity reports.
 */

/* ---------- BASIC LIBRARY ROLE TYPES ---------- */
type RegularMember = {
  memberId: string;
  booksRead: number;
};

type Librarian = {
  memberId: string;
  booksManaged: number;
};

type LibraryAdmin = {
  memberId: string;
  accessLevel: "basic" | "superuser";
};

/* ---------- UNION TYPE ---------- */
// User can be either RegularMember, Librarian, or LibraryAdmin
type LibraryPerson = RegularMember | Librarian | LibraryAdmin;

/* ---------- INTERSECTION TYPE ---------- */
// Person with multiple library roles
type MultiRoleLibrarian = RegularMember & Librarian;

/* Function using union type with type narrowing */
function displayLibraryPersonProfile(person: LibraryPerson): void {
  if ("booksRead" in person) {
    console.log(
      `Member Profile: Has completed reading ${person.booksRead} books from our collection`,
    );
  } else if ("booksManaged" in person) {
    console.log(
      `Librarian Profile: Manages and catalogues ${person.booksManaged} books in library inventory`,
    );
  } else {
    console.log(
      `Administrator Profile: System access level is '${person.accessLevel}' with full control privileges`,
    );
  }
}

/* ---------------------------Mapped Type → creates types dynamically from keys.-------------- */
// Book status mapping for member reading progress
type BookReadingStatus = "not-started" | "reading" | "completed";

type MemberBookProgressMap<BookTitles extends string> = {
  [K in BookTitles]: BookReadingStatus;
};

/* Example mapped type usage */
type LibraryBooks = "The Hobbit" | "1984" | "Atomic Habits";
type MemberReadingProgress = MemberBookProgressMap<LibraryBooks>;

/*---------------------------Conditional Type → type chosen based on condition.------------------*/
// Allow review submission only if book is completed
type BookReviewAllowed<T extends BookReadingStatus> = T extends "completed"
  ? string
  : never;

/* ---------- UTILITY TYPES ---------- */
type MemberActivityReport = {
  memberName: string;
  booksReadCount: number;
  activitySummary: string;
};

// Incomplete report with optional fields
type DraftMemberReport = Partial<MemberActivityReport>;

// Read-only finalized report
type FinalizedMemberReport = Readonly<MemberActivityReport>;

/* ---------- EXECUTION - LIBRARY EXAMPLES ---------- */
const regularMember: LibraryPerson = {
  memberId: "M001",
  booksRead: 12,
};

const libraryTeamMember: MultiRoleLibrarian = {
  memberId: "M002",
  booksRead: 8,
  booksManaged: 450,
};

console.log("=== Library Member Profiles ===");
displayLibraryPersonProfile(regularMember);
displayLibraryPersonProfile(libraryTeamMember);

/* Mapped type example - Track member reading progress */
const memberCurrentProgress: MemberReadingProgress = {
  "The Hobbit": "completed",
  "1984": "reading",
  "Atomic Habits": "not-started",
};

console.log("\n=== Current Reading Progress for Member M003 ===");
console.log(memberCurrentProgress);

/* Utility types example - Create member activity reports */
const draftMemberReport: DraftMemberReport = {
  memberName: "Rahul Kumar",
  // Other fields remain optional during initial draft phase
};

const finalMemberReport: FinalizedMemberReport = {
  memberName: "Priya Singh",
  booksReadCount: 15,
  activitySummary:
    "Highly active reader with consistent monthly borrowing pattern - Recommended for book club membership",
};

console.log("\n=== Member Activity Reports ===");
console.log("Draft Status Report:", draftMemberReport);
console.log("\nFinalized Monthly Report:", finalMemberReport);
