/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Classes & Access Modifiers
 * Description: Demonstrates public, private, protected, readonly,
 * inheritance, and abstract classes for role-based content control.
 */

/* ---------- ABSTRACT BASE CLASS ---------- */
// Blueprint for all content types
abstract class Content {
  public readonly contentTitle: string; // Visible to everyone
  public readonly contentAuthor: string; // Visible to everyone
  private contentPublished: boolean = false; // Internal state (private)

  constructor(contentTitle: string, contentAuthor: string) {
    this.contentTitle = contentTitle;
    this.contentAuthor = contentAuthor;
  }

  public publishContent(): void {
    this.contentPublished = true;
    console.log(
      `Content "${this.contentTitle}" has been published successfully`,
    );
  }

  protected getPublishedStatus(): boolean {
    // Accessible only to subclasses
    return this.contentPublished;
  }

  // Must be implemented by subclasses
  abstract getContentType(): string;
}

/* ---------- QUIZ CLASS ---------- */
// Learners can view, instructors can edit before publishing
class Quiz extends Content {
  private quizQuestions: string[] = [];

  constructor(
    contentTitle: string,
    contentAuthor: string,
    initialQuestions: string[] = [],
  ) {
    super(contentTitle, contentAuthor);
    this.quizQuestions = initialQuestions;
  }

  public addQuestion(questionText: string, userIsInstructor: boolean): void {
    if (!this.getPublishedStatus() && userIsInstructor) {
      this.quizQuestions.push(questionText);
      console.log(`Question added: "${questionText}"`);
    } else {
      throw new Error("Only instructors can add questions before publishing");
    }
  }

  public getAllQuestions(): string[] {
    return [...this.quizQuestions];
  }

  getContentType(): string {
    return "Quiz";
  }
}

/* ---------- LESSON CLASS ---------- */
// Instructors can edit lesson content before publishing
class Lesson extends Content {
  private lessonContent: string;

  constructor(
    contentTitle: string,
    contentAuthor: string,
    lessonContent: string,
  ) {
    super(contentTitle, contentAuthor);
    this.lessonContent = lessonContent;
  }

  public updateLessonContent(
    newLessonContent: string,
    userIsInstructor: boolean,
  ): void {
    if (!this.getPublishedStatus() && userIsInstructor) {
      this.lessonContent = newLessonContent;
      console.log(`Lesson content updated successfully`);
    } else {
      throw new Error("Only instructors can edit content before publishing");
    }
  }

  public getLessonContent(): string {
    return this.lessonContent;
  }

  getContentType(): string {
    return "Lesson";
  }
}

/* ---------- ASSIGNMENT CLASS ---------- */
// Challenge implementation
class Assignment extends Content {
  private assignmentDueDate: Date;

  constructor(
    contentTitle: string,
    contentAuthor: string,
    assignmentDueDate: Date,
  ) {
    super(contentTitle, contentAuthor);
    this.assignmentDueDate = assignmentDueDate;
  }

  public changeDueDate(newDueDate: Date, userIsInstructor: boolean): void {
    if (!this.getPublishedStatus() && userIsInstructor) {
      this.assignmentDueDate = newDueDate;
      console.log(`Due date updated to ${newDueDate.toDateString()}`);
    } else {
      throw new Error("Only instructors can update due date before publishing");
    }
  }

  public getAssignmentDueDate(): Date {
    return this.assignmentDueDate;
  }

  getContentType(): string {
    return "Assignment";
  }
}

/* ---------- EXECUTION ---------- */
console.log("=== Creating and Managing Learning Content ===\n");

// Create Quiz
const typeScriptQuiz = new Quiz("TypeScript Fundamentals Quiz", "Dr. Sharma");
typeScriptQuiz.addQuestion("What is TypeScript?", true);
typeScriptQuiz.addQuestion("Explain generics in TypeScript", true);
typeScriptQuiz.publishContent();

console.log(`\nQuiz Type: ${typeScriptQuiz.getContentType()}`);
console.log(`Questions: ${typeScriptQuiz.getAllQuestions().join(", ")}\n`);

// Create Lesson
const objectOrientedLesson = new Lesson(
  "Object-Oriented Programming in TypeScript",
  "Prof. Patel",
  "Initial lesson content",
);
objectOrientedLesson.updateLessonContent(
  "Updated comprehensive lesson content with examples",
  true,
);
objectOrientedLesson.publishContent();

console.log(`\nLesson Type: ${objectOrientedLesson.getContentType()}`);
console.log(`Content: ${objectOrientedLesson.getLessonContent()}\n`);

// Create Assignment
const finalProjectAssignment = new Assignment(
  "TypeScript Project Submission",
  "Instructor Kumar",
  new Date("2026-03-15"),
);
finalProjectAssignment.changeDueDate(new Date("2026-03-20"), true);
finalProjectAssignment.publishContent();

console.log(`\nAssignment Type: ${finalProjectAssignment.getContentType()}`);
console.log(
  `Due Date: ${finalProjectAssignment.getAssignmentDueDate().toDateString()}`,
);
