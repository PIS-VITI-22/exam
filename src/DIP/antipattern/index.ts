// ❌ ANTIPATTERN: Dependency Inversion Principle Violation
//
// High-level module (OrderService) directly depends on low-level modules
// (MySQLDatabase, EmailNotifier). This creates tight coupling:
//   - Cannot swap implementations without changing OrderService
//   - Cannot unit-test OrderService in isolation
//   - Adding a new DB or notification method forces editing core business logic

// Low-level module #1 — concrete database implementation
class MySQLDatabase {
  save(data: string): void {
    console.log(`[MySQL] Saving order data: "${data}"`);
  }

  find(id: string): string {
    console.log(`[MySQL] Finding order with id: ${id}`);
    return `Order#${id}`;
  }
}

// Low-level module #2 — concrete notification implementation
class EmailNotifier {
  sendEmail(message: string): void {
    console.log(`[Email] Sending notification: "${message}"`);
  }
}

// ❌ High-level module depends DIRECTLY on concrete low-level modules.
// OrderService is tightly coupled to MySQLDatabase and EmailNotifier.
// To switch to PostgreSQL or SMS notifications, you MUST modify this class.
class OrderService {
  // Direct instantiation — hardcoded dependencies (violation of DIP)
  private database: MySQLDatabase = new MySQLDatabase();
  private notifier: EmailNotifier = new EmailNotifier();

  placeOrder(orderId: string, item: string): void {
    const orderData = `${item} [id=${orderId}]`;

    // High-level logic is coupled to low-level implementation details
    this.database.save(orderData);
    this.notifier.sendEmail(`Your order has been placed: ${orderData}`);

    console.log(`[OrderService] Order placed: ${orderData}`);
  }

  getOrder(orderId: string): string {
    // Again — directly calls the concrete MySQL method
    return this.database.find(orderId);
  }
}

// ─── Demo ────────────────────────────────────────────────────────────────────
console.log("=== DIP ANTIPATTERN ===\n");

const orderService = new OrderService();
orderService.placeOrder("001", "Laptop");
console.log(orderService.getOrder("001"));

// Problems demonstrated:
// 1. OrderService can ONLY ever use MySQL — no flexibility
// 2. OrderService can ONLY ever use Email — no flexibility
// 3. To test OrderService you need a real MySQL DB and real email server
// 4. Changing notification strategy requires editing OrderService directly
