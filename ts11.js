/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Mastering Loops in TypeScript
 * Description: Demonstrates for, while, do-while, for...in, and for...of loops
 * using a library transaction processing system.
 */
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _a;
/* Sample transaction data */
var transactions = [
    { id: 1, type: "checkout" },
    { id: 2, type: "cancelled" },
    { id: 3, type: "return" },
    { id: 4, type: "priority" },
    { id: 5, type: "checkout" },
];
/* for loop: process transactions with break and continue */
var totalProcessed = 0;
for (var idx = 0; idx < transactions.length; idx++) {
    var currentTxn = transactions[idx];
    if (currentTxn.type === "cancelled") {
        continue; // Skip cancelled transactions
    }
    if (currentTxn.type === "priority") {
        console.log("High priority order received! Customer needs immediate attention. Pausing remaining checks.");
        break; // Exit loop on priority
    }
    console.log("Processing transaction ID ".concat(currentTxn.id, " - Action: ").concat(currentTxn.type));
    totalProcessed++;
}
console.log("Summary: Successfully processed ".concat(totalProcessed, " out of ").concat(transactions.length, " transactions today."));
/* while loop: process until queue is empty */
var txnQueue = __spreadArray([], transactions, true);
var queueProcessed = 0;
while (txnQueue.length > 0) {
    var currentTransaction = txnQueue.shift();
    if (currentTransaction.type === "cancelled")
        continue;
    console.log("Fetched from queue and processed transaction ".concat(currentTransaction.id, " successfully."));
    queueProcessed++;
}
console.log("Queue is now empty. Processed ".concat(queueProcessed, " valid transactions from the queue."));
/* do-while loop: runs at least once */
var returnHandled = 0;
var currentIndex = 0;
do {
    if (((_a = transactions[currentIndex]) === null || _a === void 0 ? void 0 : _a.type) === "return") {
        console.log("Customer return request found - Transaction ".concat(transactions[currentIndex].id, ". Processing refund..."));
        returnHandled++;
    }
    currentIndex++;
} while (currentIndex < transactions.length);
console.log("Finished processing returns: ".concat(returnHandled, " refund(s) initiated."));
/* for...in loop: iterate object keys */
var bookInventory = {
    "The Hobbit": 3,
    "1984": 5,
    "TypeScript Guide": 2,
};
for (var bookTitle in bookInventory) {
    console.log("Checking inventory for '".concat(bookTitle, "' - Found ").concat(bookInventory[bookTitle], " copies. Clearing stock for new catalog update."));
    bookInventory[bookTitle] = 0; // Reset inventory count
}
console.log("All books in inventory have been reset. Ready to import new stock.");
/* for...of loop: iterate array values */
var visitorList = ["Amit", "Rohit", "Priya"];
for (var _i = 0, visitorList_1 = visitorList; _i < visitorList_1.length; _i++) {
    var visitorName = visitorList_1[_i];
    console.log("Welcome to the library today, ".concat(visitorName, "! Please check in at the front desk."));
}
console.log("Library greeting complete for ".concat(visitorList.length, " visitors."));
