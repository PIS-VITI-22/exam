/**
 * BEST PRACTICE: Open/Closed Principle applied correctly
 *
 * Classes are OPEN for extension but CLOSED for modification.
 * Adding a new payment method = adding a new class only.
 * No existing code is touched → zero regression risk.
 *
 * Pattern used: Strategy + polymorphism
 */

export {};

// ── Core abstraction (closed for modification) ────────────────────────────────

interface Order {
  id: string;
  amount: number;
  currency: string;
}

/**
 * ✅ The contract every payment strategy must fulfil.
 * PaymentProcessor depends on this abstraction, not on concrete types.
 */
interface PaymentStrategy {
  readonly name: string;
  process(order: Order): void;
  calculateFee(amount: number): number;
}

// ── Concrete strategies (extension points) ────────────────────────────────────

/** ✅ Credit-card implementation — isolated, independently testable. */
class CreditCardPayment implements PaymentStrategy {
  readonly name = "CreditCard";

  process(order: Order): void {
    console.log(`[CreditCard] Charging $${order.amount} for order #${order.id}`);
    // real credit-card gateway call would go here
  }

  calculateFee(amount: number): number {
    return amount * 0.029 + 0.3; // 2.9% + $0.30
  }
}

/** ✅ PayPal implementation — no modifications to existing code needed. */
class PayPalPayment implements PaymentStrategy {
  readonly name = "PayPal";

  process(order: Order): void {
    console.log(`[PayPal] Sending $${order.amount} request for order #${order.id}`);
  }

  calculateFee(amount: number): number {
    return amount * 0.034 + 0.3; // 3.4% + $0.30
  }
}

/** ✅ Crypto implementation — added without touching PaymentProcessor at all. */
class CryptoPayment implements PaymentStrategy {
  readonly name = "Crypto";

  process(order: Order): void {
    console.log(`[Crypto] Broadcasting $${order.amount} tx for order #${order.id}`);
  }

  calculateFee(amount: number): number {
    return amount * 0.01; // 1% network fee
  }
}

/**
 * ✅ NEW payment type: BankTransfer
 * Added without modifying a single line in PaymentProcessor or any other strategy.
 */
class BankTransferPayment implements PaymentStrategy {
  readonly name = "BankTransfer";

  process(order: Order): void {
    console.log(`[BankTransfer] Initiating $${order.amount} wire for order #${order.id}`);
  }

  calculateFee(amount: number): number {
    return Math.min(amount * 0.005, 25); // 0.5%, capped at $25
  }
}

// ── Orchestrator (closed for modification) ────────────────────────────────────

/**
 * ✅ PaymentProcessor is completely closed.
 * It delegates everything to the injected strategy.
 * It will NEVER need to be edited when a new payment type is introduced.
 */
class PaymentProcessor {
  constructor(private readonly strategy: PaymentStrategy) {}

  processOrder(order: Order): void {
    const fee = this.strategy.calculateFee(order.amount);
    console.log(`\n→ Processing via ${this.strategy.name}`);
    console.log(`  Fee: $${fee.toFixed(2)}`);
    this.strategy.process(order);
  }
}

// ── Demo ──────────────────────────────────────────────────────────────────────
const order: Order = { id: "ORD-001", amount: 100, currency: "USD" };

const strategies: PaymentStrategy[] = [
  new CreditCardPayment(),
  new PayPalPayment(),
  new CryptoPayment(),
  new BankTransferPayment(), // ✅ just plug in — nothing else changes
];

for (const strategy of strategies) {
  const processor = new PaymentProcessor(strategy);
  processor.processOrder(order);
}