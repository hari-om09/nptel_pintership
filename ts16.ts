/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Design Patterns in TypeScript
 * Description: Demonstrates Singleton, Factory, Observer, and Strategy
 * patterns using a CoffeeShop management scenario.
 */

/* ---------- SINGLETON PATTERN ---------- */
// Ensures only one cafe manager exists
class CafeManager {
  private static singleInstance: CafeManager;

  private constructor() {}

  static getInstance(): CafeManager {
    if (!CafeManager.singleInstance) {
      CafeManager.singleInstance = new CafeManager();
    }
    return CafeManager.singleInstance;
  }
}

/* ---------- FACTORY PATTERN ---------- */
// Creates drinks without exposing creation logic
interface Drink {
  serve(): void;
}

class Latte implements Drink {
  serve(): void {
    console.log("Serving hot Latte with steamed milk foam");
  }
}

class Espresso implements Drink {
  serve(): void {
    console.log("Serving double shot Espresso");
  }
}

class DrinkFactory {
  static createDrink(drinkType: string): Drink {
    if (drinkType === "latte") return new Latte();
    if (drinkType === "espresso") return new Espresso();
    throw new Error("Unknown drink type requested");
  }
}

/* ---------- OBSERVER PATTERN ---------- */
// Notifies all observers when a drink is ready
interface Observer {
  update(notificationMessage: string): void;
}

class Customer implements Observer {
  constructor(private customerName: string) {}

  update(notificationMessage: string): void {
    console.log(
      `Customer ${this.customerName} notification: ${notificationMessage}`,
    );
  }
}

class InventorySystem implements Observer {
  update(notificationMessage: string): void {
    console.log(`Inventory system alert: ${notificationMessage}`);
  }
}

class PromotionSystem implements Observer {
  update(notificationMessage: string): void {
    console.log(`Promotion system update: ${notificationMessage}`);
  }
}

class DrinkOrder {
  private subscribedObservers: Observer[] = [];

  addObserver(observerInstance: Observer): void {
    this.subscribedObservers.push(observerInstance);
  }

  notifyAll(notificationMessage: string): void {
    this.subscribedObservers.forEach((observer) =>
      observer.update(notificationMessage),
    );
  }

  completeOrder(): void {
    this.notifyAll("Drink order is ready for pickup at counter");
  }
}

/* ---------- STRATEGY PATTERN ---------- */
// Allows switching preparation methods dynamically
interface PrepStrategy {
  prepare(): void;
}

class FastPrep implements PrepStrategy {
  prepare(): void {
    console.log("Preparing drink quickly using express method - 3 minutes");
  }
}

class EcoPrep implements PrepStrategy {
  prepare(): void {
    console.log("Preparing drink using eco-friendly sustainable method");
  }
}

class Barista {
  constructor(private preparationStrategy: PrepStrategy) {}

  setStrategy(newStrategy: PrepStrategy): void {
    this.preparationStrategy = newStrategy;
  }

  makeDrink(): void {
    this.preparationStrategy.prepare();
  }
}

/* ---------- EXECUTION ---------- */

// Singleton Pattern
console.log("=== Singleton Pattern Demo ===");
const firstCafeManagerInstance = CafeManager.getInstance();
const secondCafeManagerInstance = CafeManager.getInstance();
console.log(
  `Manager instances are same object: ${firstCafeManagerInstance === secondCafeManagerInstance}\n`,
); // true

// Factory Pattern
console.log("=== Factory Pattern Demo ===");
const latteOrder = DrinkFactory.createDrink("latte");
latteOrder.serve();

const espressoOrder = DrinkFactory.createDrink("espresso");
espressoOrder.serve();

// Observer Pattern
console.log("\n=== Observer Pattern Demo ===");
const coffeeOrder = new DrinkOrder();
coffeeOrder.addObserver(new Customer("Rahul"));
coffeeOrder.addObserver(new InventorySystem());
coffeeOrder.addObserver(new PromotionSystem());
coffeeOrder.completeOrder();

// Strategy Pattern
console.log("\n=== Strategy Pattern Demo ===");
const baristaStaff = new Barista(new FastPrep());
baristaStaff.makeDrink();

console.log("\nChanging to eco-friendly preparation...");
baristaStaff.setStrategy(new EcoPrep());
baristaStaff.makeDrink();
