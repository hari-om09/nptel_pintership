/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Mastering Loops in TypeScript
 * Description: Demonstrates for, while, do-while, for...in, and for...of loops
 * using a library transaction processing system.
 */

/* Transaction type definition */
type Transaction = {
  id: number;
  type: "checkout" | "return" | "cancelled" | "priority";
};

/* Sample transaction data */
const transactions: Transaction[] = [
  { id: 1, type: "checkout" },
  { id: 2, type: "cancelled" },
  { id: 3, type: "return" },
  { id: 4, type: "priority" },
  { id: 5, type: "checkout" },
];

/* for loop: process transactions with break and continue */
let totalProcessed = 0;
for (let idx = 0; idx < transactions.length; idx++) {
  const currentTxn = transactions[idx]!;

  if (currentTxn.type === "cancelled") {
    continue; // Skip cancelled transactions
  }

  if (currentTxn.type === "priority") {
    console.log(
      "High priority order received! Customer needs immediate attention. Pausing remaining checks.",
    );
    break; // Exit loop on priority
  }

  console.log(
    `Processing transaction ID ${currentTxn.id} - Action: ${currentTxn.type}`,
  );
  totalProcessed++;
}
console.log(
  `Summary: Successfully processed ${totalProcessed} out of ${transactions.length} transactions today.`,
);

/* while loop: process until queue is empty */
let txnQueue = [...transactions];
let queueProcessed = 0;

while (txnQueue.length > 0) {
  const currentTransaction = txnQueue.shift()!;
  if (currentTransaction.type === "cancelled") continue;
  console.log(
    `Fetched from queue and processed transaction ${currentTransaction.id} successfully.`,
  );
  queueProcessed++;
}
console.log(
  `Queue is now empty. Processed ${queueProcessed} valid transactions from the queue.`,
);

/* do-while loop: runs at least once */
let returnHandled = 0;
let currentIndex = 0;

do {
  if (transactions[currentIndex]?.type === "return") {
    console.log(
      `Customer return request found - Transaction ${transactions[currentIndex]!.id}. Processing refund...`,
    );
    returnHandled++;
  }
  currentIndex++;
} while (currentIndex < transactions.length);
console.log(
  `Finished processing returns: ${returnHandled} refund(s) initiated.`,
);

/* for...in loop: iterate object keys */
const bookInventory: { [bookTitle: string]: number } = {
  "The Hobbit": 3,
  "1984": 5,
  "TypeScript Guide": 2,
};

for (const bookTitle in bookInventory) {
  console.log(
    `Checking inventory for '${bookTitle}' - Found ${bookInventory[bookTitle]} copies. Clearing stock for new catalog update.`,
  );
  bookInventory[bookTitle] = 0; // Reset inventory count
}
console.log(
  "All books in inventory have been reset. Ready to import new stock.",
);

/* for...of loop: iterate array values */
const visitorList: string[] = ["Amit", "Rohit", "Priya"];

for (const visitorName of visitorList) {
  console.log(
    `Welcome to the library today, ${visitorName}! Please check in at the front desk.`,
  );
}
console.log(`Library greeting complete for ${visitorList.length} visitors.`);
