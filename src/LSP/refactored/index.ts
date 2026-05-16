/**
 * REFACTORED: Liskov Substitution Principle — Best Practices
 * ===========================================================
 *
 * LSP states: "Objects of a superclass should be replaceable
 * with objects of a subclass without breaking the program."
 *
 * FIX STRATEGY:
 *  1. Model only SHARED behavior in the base abstraction.
 *  2. Split capabilities into fine-grained interfaces (ISP synergy).
 *  3. Never throw from, or weaken, an inherited contract.
 *  4. Prefer composition / interface segregation over deep inheritance.
 */

// ═══════════════════════════════════════════════════════════════
// EXAMPLE 1 — Shape hierarchy  (Rectangle / Square fix)
// ═══════════════════════════════════════════════════════════════

/**
 * ✅ Abstract base exposes ONLY what every shape truly shares.
 *    Width/height mutation is NOT shared — squares never allow it.
 */
interface Shape {
  area(): number;
  perimeter(): number;
  describe(): string;
}

/** ✅ Rectangle is a concrete type — not a base class for Square. */
class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}

  setWidth(width: number): void  { this.width  = width;  }
  setHeight(height: number): void { this.height = height; }
  getWidth(): number  { return this.width;  }
  getHeight(): number { return this.height; }

  area(): number      { return this.width * this.height; }
  perimeter(): number { return 2 * (this.width + this.height); }
  describe(): string  {
    return `Rectangle(${this.width}×${this.height}) area=${this.area()} perimeter=${this.perimeter()}`;
  }
}

/** ✅ Square is its OWN concrete type — no forced inheritance from Rectangle. */
class Square implements Shape {
  constructor(private side: number) {}

  setSide(side: number): void { this.side = side; }
  getSide(): number { return this.side; }

  area(): number      { return this.side ** 2; }
  perimeter(): number { return 4 * this.side; }
  describe(): string  {
    return `Square(${this.side}×${this.side}) area=${this.area()} perimeter=${this.perimeter()}`;
  }
}

class Circle implements Shape {
  constructor(private radius: number) {}

  area(): number      { return Math.PI * this.radius ** 2; }
  perimeter(): number { return 2 * Math.PI * this.radius; }
  describe(): string  {
    return `Circle(r=${this.radius}) area=${this.area().toFixed(2)} perimeter=${this.perimeter().toFixed(2)}`;
  }
}

/**
 * ✅ Works with ANY Shape — Rectangle, Square, Circle, or future types.
 *    No surprises; every Shape honors area() and perimeter().
 */
function printShapeInfo(shape: Shape): void {
  console.log("  " + shape.describe());
}

function totalArea(shapes: Shape[]): number {
  return shapes.reduce((sum, s) => sum + s.area(), 0);
}


// ═══════════════════════════════════════════════════════════════
// EXAMPLE 2 — Bird hierarchy  (Eagle / Penguin fix)
// ═══════════════════════════════════════════════════════════════

/**
 * ✅ Segregate capabilities into separate interfaces.
 *    Only birds that CAN fly implement Flyable.
 */
interface Flyable {
  fly(): string;
}

interface Swimmable {
  swim(): string;
}

/** ✅ Base Bird exposes only truly universal behavior. */
abstract class Bird {
  abstract name: string;
  eat(): string { return `${this.name} is eating`; }
  sleep(): string { return `${this.name} is sleeping`; }
}

/** ✅ Eagle: Bird + Flyable */
class Eagle extends Bird implements Flyable {
  name = "Eagle";
  fly(): string { return `${this.name} soars on thermal currents`; }
}

/** ✅ Penguin: Bird + Swimmable — no fly() at all, no lie, no throw */
class Penguin extends Bird implements Swimmable {
  name = "Penguin";
  swim(): string { return `${this.name} dives through icy water`; }
}

/** ✅ Duck can do both */
class Duck extends Bird implements Flyable, Swimmable {
  name = "Duck";
  fly(): string  { return `${this.name} flies low over the pond`; }
  swim(): string { return `${this.name} paddles along the surface`; }
}

/** ✅ Only asks flyable birds to fly — type system enforces it */
function makeFlyableBirdFly(bird: Bird & Flyable): void {
  console.log("  " + bird.fly());
}

function makeSwimmableBirdSwim(bird: Bird & Swimmable): void {
  console.log("  " + bird.swim());
}


// ═══════════════════════════════════════════════════════════════
// EXAMPLE 3 — Payment hierarchy  (Crypto refund fix)
// ═══════════════════════════════════════════════════════════════

/**
 * ✅ Separate capability interfaces — not every payment is refundable.
 */
interface Payable {
  processPayment(amount: number): PaymentResult;
}

interface Refundable {
  refund(amount: number): PaymentResult;
}

interface PaymentResult {
  success: boolean;
  message: string;
  transactionId: string;
}

function generateTxId(): string {
  return "TXN-" + Math.random().toString(36).slice(2, 10).toUpperCase();
}

/** ✅ CreditCard: supports both payment and refund */
class CreditCardPayment implements Payable, Refundable {
  processPayment(amount: number): PaymentResult {
    return {
      success: true,
      message: `Credit card charged $${amount}`,
      transactionId: generateTxId(),
    };
  }

  refund(amount: number): PaymentResult {
    return {
      success: true,
      message: `Refunded $${amount} to credit card`,
      transactionId: generateTxId(),
    };
  }
}

/** ✅ CryptoPayment: only Payable — no broken refund promise */
class CryptoPayment implements Payable {
  processPayment(amount: number): PaymentResult {
    return {
      success: true,
      message: `Crypto payment of $${amount} confirmed on-chain`,
      transactionId: generateTxId(),
    };
  }
  // No refund() — honest about what crypto supports
}

/** ✅ BankTransfer: supports both */
class BankTransferPayment implements Payable, Refundable {
  processPayment(amount: number): PaymentResult {
    return {
      success: true,
      message: `Bank transfer of $${amount} initiated`,
      transactionId: generateTxId(),
    };
  }

  refund(amount: number): PaymentResult {
    return {
      success: true,
      message: `Reversal of $${amount} submitted to bank`,
      transactionId: generateTxId(),
    };
  }
}

/** ✅ Works with any Payable — always safe */
function charge(payment: Payable, amount: number): void {
  const result = payment.processPayment(amount);
  console.log(`  ${result.success ? "✅" : "❌"} ${result.message} [${result.transactionId}]`);
}

/** ✅ Works only with Refundable — type system prevents passing CryptoPayment */
function refund(payment: Refundable, amount: number): void {
  const result = payment.refund(amount);
  console.log(`  ${result.success ? "✅" : "❌"} ${result.message} [${result.transactionId}]`);
}


// ═══════════════════════════════════════════════════════════════
// EXAMPLE 4 — Notification system  (bonus real-world example)
// ═══════════════════════════════════════════════════════════════

interface Notification {
  send(to: string, message: string): NotificationResult;
}

interface SchedulableNotification extends Notification {
  schedule(to: string, message: string, at: Date): NotificationResult;
}

interface NotificationResult {
  sent: boolean;
  channel: string;
  details: string;
}

class EmailNotification implements SchedulableNotification {
  send(to: string, message: string): NotificationResult {
    return { sent: true, channel: "email", details: `Email to ${to}: "${message}"` };
  }
  schedule(to: string, message: string, at: Date): NotificationResult {
    return { sent: true, channel: "email", details: `Scheduled email to ${to} at ${at.toISOString()}: "${message}"` };
  }
}

/** ✅ SMS can send but cannot schedule — honest interface */
class SMSNotification implements Notification {
  send(to: string, message: string): NotificationResult {
    return { sent: true, channel: "sms", details: `SMS to ${to}: "${message}"` };
  }
}

class PushNotification implements SchedulableNotification {
  send(to: string, message: string): NotificationResult {
    return { sent: true, channel: "push", details: `Push to device ${to}: "${message}"` };
  }
  schedule(to: string, message: string, at: Date): NotificationResult {
    return { sent: true, channel: "push", details: `Scheduled push to ${to} at ${at.toISOString()}` };
  }
}

function broadcast(channels: Notification[], message: string): void {
  channels.forEach(ch => {
    const r = ch.send("user@example.com", message);
    console.log(`  ${r.sent ? "✅" : "❌"} [${r.channel.padEnd(5)}] ${r.details}`);
  });
}


// ═══════════════════════════════════════════════════════════════
// DEMO
// ═══════════════════════════════════════════════════════════════

console.log("=".repeat(62));
console.log("  REFACTORED — LSP Best Practices");
console.log("=".repeat(62));

// ── Example 1: Shapes ────────────────────────────────────────
console.log("\n📐 Example 1: Shapes — no forced Rectangle→Square hierarchy\n");

const shapes: Shape[] = [
  new Rectangle(4, 5),
  new Square(4),
  new Circle(3),
];

shapes.forEach(s => printShapeInfo(s));
console.log(`\n  Total area of all shapes: ${totalArea(shapes).toFixed(2)}`);

const rect = new Rectangle(3, 3);
rect.setWidth(4);
rect.setHeight(5);
console.log(`\n  Rectangle after mutation: ${rect.describe()}`);
console.log(`  Area = 4×5 = ${rect.area()} ✅ Contract honored\n`);

// ── Example 2: Birds ─────────────────────────────────────────
console.log("🐦 Example 2: Birds — capability interfaces\n");

const eagle = new Eagle();
const penguin = new Penguin();
const duck = new Duck();

console.log("  Flying birds:");
makeFlyableBirdFly(eagle);
makeFlyableBirdFly(duck);

console.log("\n  Swimming birds:");
makeSwimmableBirdSwim(penguin);
makeSwimmableBirdSwim(duck);

console.log("\n  All birds can eat & sleep:");
[eagle, penguin, duck].forEach(b =>
  console.log(`  ${b.eat()} | ${b.sleep()}`)
);
console.log();

// ── Example 3: Payments ──────────────────────────────────────
console.log("💳 Example 3: Payments — honest capability contracts\n");

const creditCard = new CreditCardPayment();
const cryptoPay  = new CryptoPayment();
const bank       = new BankTransferPayment();

console.log("  Processing payments:");
charge(creditCard, 150);
charge(cryptoPay, 200);
charge(bank, 300);

console.log("\n  Processing refunds (only Refundable types):");
refund(creditCard, 150);
refund(bank, 300);
// refund(cryptoPay, 200);  // ✅ TypeScript compile error — impossible to call

// ── Example 4: Notifications ─────────────────────────────────
console.log("\n📣 Example 4: Notification broadcast\n");

const channels: Notification[] = [
  new EmailNotification(),
  new SMSNotification(),
  new PushNotification(),
];

broadcast(channels, "Your order has shipped!");

console.log("\n  Scheduling via schedulable channels only:");
const schedulable: SchedulableNotification[] = [
  new EmailNotification(),
  new PushNotification(),
];
const tomorrow = new Date(Date.now() + 86_400_000);
schedulable.forEach(ch => {
  const r = ch.schedule("user@example.com", "Reminder: payment due", tomorrow);
  console.log(`  ✅ [${r.channel.padEnd(5)}] ${r.details}`);
});

console.log("\n" + "=".repeat(62));
console.log("  LSP Summary:");
console.log("  ✅ Subtypes honor every contract of their base type");
console.log("  ✅ No throws where parent promises a return value");
console.log("  ✅ Capabilities modeled as interfaces, not forced inheritance");
console.log("  ✅ Any subtype can substitute its base without surprises");
console.log("=".repeat(62));
