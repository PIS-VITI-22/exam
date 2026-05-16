/**
 * ANTIPATTERN: Liskov Substitution Principle Violation
 * =====================================================
 * Classic example: Rectangle → Square inheritance
 *
 * LSP states: "Objects of a superclass should be replaceable
 * with objects of a subclass without breaking the program."
 *
 * PROBLEM: Square extends Rectangle but CANNOT honor its contract.
 * Setting width/height independently is meaningless for a square,
 * so Square overrides setters in a way that breaks Rectangle's behavior.
 * Any function that depends on Rectangle will FAIL silently with a Square.
 */

// ─── Base class ───────────────────────────────────────────────────────────────

class Rectangle {
  protected _width: number;
  protected _height: number;

  constructor(width: number, height: number) {
    this._width = width;
    this._height = height;
  }

  setWidth(width: number): void {
    this._width = width;
  }

  setHeight(height: number): void {
    this._height = height;
  }

  getWidth(): number {
    return this._width;
  }

  getHeight(): number {
    return this._height;
  }

  area(): number {
    return this._width * this._height;
  }

  describe(): string {
    return `Rectangle(${this._width}x${this._height}) area=${this.area()}`;
  }
}

// ─── Violating subclass ───────────────────────────────────────────────────────

/**
 * ❌ LSP VIOLATION: Square overrides setWidth/setHeight to keep sides equal.
 * This BREAKS the Rectangle contract: after setWidth(5), getWidth() === 5
 * is guaranteed for Rectangle — but Square silently changes height too.
 */
class Square extends Rectangle {
  constructor(side: number) {
    super(side, side);
  }

  // ❌ Violates Rectangle contract — caller does NOT expect height to change
  setWidth(width: number): void {
    this._width = width;
    this._height = width; // surprise mutation!
  }

  // ❌ Violates Rectangle contract — caller does NOT expect width to change
  setHeight(height: number): void {
    this._width = height; // surprise mutation!
    this._height = height;
  }
}

// ─── Function that relies on Rectangle contract ───────────────────────────────

/**
 * This function EXPECTS Rectangle behavior:
 * after setWidth(4) and setHeight(5), area must be 20.
 */
function assertRectangleBehavior(shape: Rectangle): void {
  shape.setWidth(4);
  shape.setHeight(5);

  const area = shape.area();
  const expected = 20;

  console.log(`  Shape   : ${shape.describe()}`);
  console.log(`  Area    : ${area}`);
  console.log(`  Expected: ${expected}`);

  if (area === expected) {
    console.log("  ✅ PASS — behaves like a Rectangle\n");
  } else {
    console.log("  ❌ FAIL — LSP violated! Square broke the Rectangle contract\n");
  }
}

// ─── Another common antipattern: Bird hierarchy ───────────────────────────────

abstract class Bird {
  abstract name: string;

  // ❌ Not all birds fly — this method does not belong on the base class
  fly(): string {
    return `${this.name} is flying`;
  }

  eat(): string {
    return `${this.name} is eating`;
  }
}

class Eagle extends Bird {
  name = "Eagle";
  // ✔ Eagle CAN fly — no issue here
}

/**
 * ❌ LSP VIOLATION: Penguin cannot fly, so it throws an error
 * (or returns nonsense). Replacing Bird with Penguin breaks callers.
 */
class Penguin extends Bird {
  name = "Penguin";

  fly(): string {
    // ❌ Throwing from an inherited method destroys substitutability
    throw new Error("Penguins cannot fly!");
  }
}

function makeBirdFly(bird: Bird): void {
  try {
    console.log("  " + bird.fly());
    console.log("  ✅ OK\n");
  } catch (e: any) {
    console.log(`  ❌ CRASH — ${e.message}`);
    console.log("  LSP violated: Penguin cannot substitute Bird\n");
  }
}

// ─── Payment antipattern ──────────────────────────────────────────────────────

abstract class Payment {
  abstract processPayment(amount: number): string;

  // ❌ Assumes ALL payments support refunds — not true
  refund(amount: number): string {
    return `Refunded $${amount}`;
  }
}

class CreditCardPayment extends Payment {
  processPayment(amount: number): string {
    return `Credit card charged $${amount}`;
  }
}

/**
 * ❌ LSP VIOLATION: Crypto payments cannot be refunded.
 * Subclass throws where the parent class promises a valid return.
 */
class CryptoPayment extends Payment {
  processPayment(amount: number): string {
    return `Crypto payment of $${amount} sent`;
  }

  refund(_amount: number): string {
    // ❌ Contract broken — parent says "returns string", child throws
    throw new Error("Crypto transactions are irreversible!");
  }
}

function processRefund(payment: Payment, amount: number): void {
  try {
    const result = payment.refund(amount);
    console.log("  " + result);
    console.log("  ✅ OK\n");
  } catch (e: any) {
    console.log(`  ❌ CRASH — ${e.message}`);
    console.log("  LSP violated: CryptoPayment cannot substitute Payment\n");
  }
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

console.log("=".repeat(60));
console.log("  ANTIPATTERN — LSP Violations");
console.log("=".repeat(60));

console.log("\n📐 Example 1: Rectangle / Square\n");
console.log("  Testing with Rectangle:");
assertRectangleBehavior(new Rectangle(1, 1));
console.log("  Testing with Square (should behave like Rectangle):");
assertRectangleBehavior(new Square(1));

console.log("🐦 Example 2: Bird / Penguin\n");
console.log("  Making Eagle fly:");
makeBirdFly(new Eagle());
console.log("  Making Penguin fly:");
makeBirdFly(new Penguin());

console.log("💳 Example 3: Payment / CryptoPayment\n");
console.log("  Refunding CreditCard payment:");
processRefund(new CreditCardPayment(), 100);
console.log("  Refunding Crypto payment:");
processRefund(new CryptoPayment(), 100);

console.log("=".repeat(60));
console.log("  All three examples above violate LSP.");
console.log("  See /refactored for the correct approach.");
console.log("=".repeat(60));
