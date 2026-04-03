/**
 * ❌ ANTIPATTERN: Violation of the Dependency Inversion Principle (DIP)
 *
 * Problem:
 *  - High-level module `OrderService` directly depends on low-level concrete classes:
 *    `MySQLDatabase`, `EmailNotifier`, `ConsoleLogger`.
 *  - Any change to a low-level module forces changes in the high-level module.
 *  - It is impossible to replace a dependency (e.g., switch DB) without modifying `OrderService`.
 *  - Unit testing is extremely difficult — we can't inject mocks.
 *
 * DIP states:
 *  A. High-level modules should NOT depend on low-level modules.
 *     Both should depend on abstractions.
 *  B. Abstractions should NOT depend on details.
 *     Details should depend on abstractions.
 */

// ─────────────────────────────────────────────
// LOW-LEVEL MODULES (concrete implementations)
// ─────────────────────────────────────────────

class MySQLDatabase {
  save(order: object): void {
    console.log(`[MySQLDatabase] Saving order to MySQL:`, order);
  }

  find(orderId: string): object | null {
    console.log(`[MySQLDatabase] Finding order ${orderId} in MySQL`);
    return { id: orderId, product: "Laptop", qty: 1 };
  }
}

class EmailNotifier {
  sendConfirmation(email: string, orderId: string): void {
    console.log(`[EmailNotifier] Sending confirmation email to ${email} for order ${orderId}`);
  }
}

class ConsoleLogger {
  log(message: string): void {
    console.log(`[ConsoleLogger] ${message}`);
  }
}

// ─────────────────────────────────────────────
// HIGH-LEVEL MODULE — tightly coupled to all concrete classes above
// ─────────────────────────────────────────────

class BadOrderService {
  // ❌ Direct instantiation of low-level concrete classes
  private database = new MySQLDatabase();
  private notifier = new EmailNotifier();
  private logger = new ConsoleLogger();

  placeOrder(order: { id: string; product: string; qty: number; email: string }): void {
    this.logger.log(`Placing order: ${order.id}`);

    // ❌ Hardcoded dependency — can't switch to PostgreSQL, MongoDB, etc.
    this.database.save(order);

    // ❌ Hardcoded dependency — can't switch to SMS or Slack notification
    this.notifier.sendConfirmation(order.email, order.id);

    this.logger.log(`Order ${order.id} placed successfully`);
  }

  getOrder(orderId: string): object | null {
    this.logger.log(`Fetching order: ${orderId}`);

    // ❌ Impossible to inject a mock for testing
    return this.database.find(orderId);
  }
}

// ─────────────────────────────────────────────
// USAGE — works, but is completely rigid and untestable
// ─────────────────────────────────────────────

const orderService = new BadOrderService();

orderService.placeOrder({
  id: "ORD-001",
  product: "Laptop",
  qty: 1,
  email: "customer@example.com",
});

const found = orderService.getOrder("ORD-001");
console.log("[Result]", found);

/**
 * 🚫 Why this is bad:
 *
 * 1. Switching from MySQL → PostgreSQL requires editing `OrderService`.
 * 2. Switching from Email → SMS requires editing `OrderService`.
 * 3. Writing unit tests means real DB calls and real emails are sent.
 * 4. Every new requirement breaks the Open/Closed Principle too.
 * 5. The architecture is brittle, rigid, and impossible to scale.
 */