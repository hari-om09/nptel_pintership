var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Book = /** @class */ (function () {
    function Book(id, title, author) {
        this.checkOut = false;
        this.id = id;
        this.title = title;
        this.author = author;
    }
    Book.prototype.checkout = function () {
        this.checkOut = true;
    };
    Book.prototype.returnBook = function () {
        this.checkOut = false;
    };
    Book.prototype.isAvailabe = function () {
        return !this.checkOut;
    };
    return Book;
}());
var FictionBook = /** @class */ (function (_super) {
    __extends(FictionBook, _super);
    function FictionBook(id, title, author) {
        return _super.call(this, id, title, author) || this;
    }
    FictionBook.prototype.getDescription = function () {
        return "".concat(this.title, " by ").concat(this.author, " is a fiction book.");
    };
    return FictionBook;
}(Book));
var ScienceBook = /** @class */ (function (_super) {
    __extends(ScienceBook, _super);
    function ScienceBook(id, title, author) {
        return _super.call(this, id, title, author) || this;
    }
    ScienceBook.prototype.getDescription = function () {
        return "".concat(this.title, " by ").concat(this.author, " is a fiction book.");
    };
    return ScienceBook;
}(Book));
var Library = /** @class */ (function () {
    function Library() {
        this.items = [];
    }
    Library.prototype.addItem = function (item) {
        this.items.push(item);
    };
    Library.prototype.getAll = function () {
        return this.items;
    };
    return Library;
}());
var bookShelf = new Library();
bookShelf.addItem(new FictionBook(1, "The Great Gatsby", "F. Scott Fitzgerald"));
bookShelf.addItem(new ScienceBook(2, "A Brief History of Time", "Stephen Hawking"));
console.log("BookList ----------");
bookShelf.getAll().forEach(function (book) {
    console.log(book.getDescription());
});
console.log("Checkout demo -----------");
var firstBook = bookShelf.getAll()[0];
console.log("Before Checkout , is available", firstBook.isAvailabe());
firstBook.checkout();
console.log("after Checkout , is available", firstBook.isAvailabe());
firstBook.returnBook();
console.log("after return , is available", firstBook.isAvailabe());
