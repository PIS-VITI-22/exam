/**
 * ANTIPATTERN: Violation of the Open/Closed Principle
 *
 * The class is NOT closed for modification.
 * Every time a new payment method is added, we must modify
 * the existing PaymentProcessor class — risking bugs in already-working code.
 *
 * Problems:
 *  - Adding a new payment type requires editing this file
 *  - The switch/if-else grows indefinitely
 *  - Unit-testing individual payment types is harder
 *  - High risk of regression bugs when touching existing logic
 */

export {};

type PaymentType = "credit_card" | "paypal" | "crypto"; // must be edited every time

interface Order {
  id: string;
  amount: number;
  currency: string;
}

class PaymentProcessor {
  /**
   * ❌ Every new payment method forces us to modify this method.
   * This violates OCP: the class is open for modification.
   */
  process(order: Order, paymentType: PaymentType): void {
    if (paymentType === "credit_card") {
      console.log(`[CreditCard] Charging $${order.amount} for order #${order.id}`);
      // credit-card-specific logic …
    } else if (paymentType === "paypal") {
      console.log(`[PayPal] Sending $${order.amount} request for order #${order.id}`);
      // paypal-specific logic …
    } else if (paymentType === "crypto") {
      console.log(`[Crypto] Broadcasting $${order.amount} tx for order #${order.id}`);
      // crypto-specific logic …
    }
    // 🚨 To add "bank_transfer" we MUST come back here and add another branch
  }

  /**
   * ❌ Same issue: calculating fees requires touching this class for every new type.
   */
  calculateFee(amount: number, paymentType: PaymentType): number {
    if (paymentType === "credit_card") {
      return amount * 0.029 + 0.3;
    } else if (paymentType === "paypal") {
      return amount * 0.034 + 0.3;
    } else if (paymentType === "crypto") {
      return amount * 0.01;
    }
    return 0;
  }
}

// ── Demo ──────────────────────────────────────────────────────────────────────
const processor = new PaymentProcessor();
const order: Order = { id: "ORD-001", amount: 100, currency: "USD" };

processor.process(order, "credit_card");
processor.process(order, "paypal");
processor.process(order, "crypto");

console.log("Credit card fee:", processor.calculateFee(100, "credit_card").toFixed(2));
console.log("PayPal fee:     ", processor.calculateFee(100, "paypal").toFixed(2));
console.log("Crypto fee:     ", processor.calculateFee(100, "crypto").toFixed(2));