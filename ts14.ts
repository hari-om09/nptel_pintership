/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Generics in TypeScript
 * Description: Demonstrates generic classes and functions to build
 * reusable, type-safe tools for handling different data types in a library system.
 */

/* Generic class to store items of any type */
class GenericCollection<T> {
  private itemCollection: T[] = [];

  addItem(item: T): void {
    // Ensures only the correct type is added
    this.itemCollection.push(item);
  }

  getAllItems(): T[] {
    // Returns a copy to preserve encapsulation
    return [...this.itemCollection];
  }
}

/* Generic function to retrieve first item from any array */
function retrieveFirstElement<T>(itemArray: T[]): T | undefined {
  // Works with arrays of any type
  return itemArray[0];
}

/* Using generic class with string reviews */
const memberBookReviews = new GenericCollection<string>();
memberBookReviews.addItem("Excellent novel, highly recommended for readers");
memberBookReviews.addItem("Great character development and plot twists");
memberBookReviews.addItem("Could have more detailed world-building");

/* Using generic class with object ratings */
type BookReviewRecord = {
  rating: number;
  reviewComment: string;
  memberName: string;
};

const libraryBookRatings = new GenericCollection<BookReviewRecord>();
libraryBookRatings.addItem({
  rating: 5,
  reviewComment: "Masterpiece! Every page is engaging",
  memberName: "Rahul Singh",
});
libraryBookRatings.addItem({
  rating: 4,
  reviewComment: "Good story with some pacing issues",
  memberName: "Priya sharma",
});

/* Using generic function */
const firstMemberReview = retrieveFirstElement(memberBookReviews.getAllItems());
const firstRatedBook = retrieveFirstElement(libraryBookRatings.getAllItems());

console.log("First Member Review:", firstMemberReview);
console.log("First Rated Book:", firstRatedBook);

/* Additional Examples */
const libraryCopyInventory = new GenericCollection<number>();
libraryCopyInventory.addItem(5);
libraryCopyInventory.addItem(3);
libraryCopyInventory.addItem(8);

const firstInventoryCount = retrieveFirstElement(
  libraryCopyInventory.getAllItems()
);
console.log("First Copy Count:", firstInventoryCount);
