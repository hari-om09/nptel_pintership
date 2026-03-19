abstract class Book {
    protected id : number;
    public title : string;
    public author : string;
    private checkOut : boolean = false;

    constructor(id : number,title : string,author : string){
        this.id = id;
        this.title = title;
        this.author = author;
    }

    abstract getDescription(): string;

    public checkout():void{
        this.checkOut = true;
    }

    public returnBook():void{
        this.checkOut = false;
    }

    public isAvailabe():boolean{
        return !this.checkOut;
    }
}

class FictionBook extends Book {
    constructor(id : number,title : string,author : string){
        super(id,title,author);
    }

    getDescription(): string {
        return `${this.title} by ${this.author} is a fiction book.`;
    }
}

class ScienceBook extends Book {
  constructor(id: number, title: string, author: string) {
    super(id, title, author);
  }

  getDescription(): string {
    return `${this.title} by ${this.author} is a fiction book.`;
  }
}

class Library <T>{
    private items :T[]  = [];

    addItem(item : T){
        this.items.push(item);
    }

    getAll():T[]{
        return this.items;
    }


}

const bookShelf = new Library<Book>();
bookShelf.addItem(new FictionBook(1,"The Great Gatsby","F. Scott Fitzgerald"));
bookShelf.addItem(new ScienceBook(2,"A Brief History of Time","Stephen Hawking"));

console.log("BookList ----------");
bookShelf.getAll().forEach(book => {
    console.log(book.getDescription());
});

console.log("Checkout demo -----------");
const firstBook = bookShelf.getAll()[0];

console.log("Before Checkout , is available",firstBook.isAvailabe());
firstBook.checkout();
console.log("after Checkout , is available",firstBook.isAvailabe());
firstBook.returnBook();
console.log("after return , is available",firstBook.isAvailabe());



