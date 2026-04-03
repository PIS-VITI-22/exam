// ✅ BEST PRACTICE: Dependency Inversion Principle Applied
//
// DIP states:
//   A. High-level modules should NOT depend on low-level modules.
//      Both should depend on ABSTRACTIONS (interfaces).
//   B. Abstractions should NOT depend on details.
//      Details (concrete classes) should depend on abstractions.
//
// Solution: introduce interfaces that both high-level and low-level modules
// depend on. High-level modules receive their dependencies from outside
// (Dependency Injection), not by creating them internally.

// ─── Abstractions (interfaces) ───────────────────────────────────────────────

// IDatabase — abstraction that both OrderService and concrete DBs depend on
interface IDatabase {
  save(data: string): void;
  find(id: string): string;
}

// INotifier — abstraction that both OrderService and concrete notifiers depend on
interface INotifier {
  notify(message: string): void;
}

// ─── Low-level modules (details depend on abstractions) ──────────────────────

// ✅ MySQL implementation — implements IDatabase abstraction
class MySQLDatabaseDIP implements IDatabase {
  save(data: string): void {
    console.log(`[MySQL] Saving order data: "${data}"`);
  }

  find(id: string): string {
    console.log(`[MySQL] Finding order with id: ${id}`);
    return `Order#${id} (from MySQL)`;
  }
}

// ✅ PostgreSQL implementation — implements the same IDatabase abstraction
class PostgreSQLDatabase implements IDatabase {
  save(data: string): void {
    console.log(`[PostgreSQL] Saving order data: "${data}"`);
  }

  find(id: string): string {
    console.log(`[PostgreSQL] Finding order with id: ${id}`);
    return `Order#${id} (from PostgreSQL)`;
  }
}

// ✅ In-memory implementation — great for unit tests, implements IDatabase
class InMemoryDatabase implements IDatabase {
  private store: Record<string, string> = {};

  save(data: string): void {
    const id = `mem_${Date.now()}`;
    this.store[id] = data;
    console.log(`[InMemory] Saved order data: "${data}"`);
  }

  find(id: string): string {
    return this.store[id] ?? `Order#${id} (from InMemory)`;
  }
}

// ✅ Email notifier — implements INotifier abstraction
class EmailNotifierDIP implements INotifier {
  notify(message: string): void {
    console.log(`[Email] Sending notification: "${message}"`);
  }
}

// ✅ SMS notifier — implements the same INotifier abstraction
class SMSNotifier implements INotifier {
  notify(message: string): void {
    console.log(`[SMS] Sending notification: "${message}"`);
  }
}

// ✅ Composite notifier — sends via BOTH email and SMS (Open/Closed bonus!)
class CompositeNotifier implements INotifier {
  constructor(private readonly notifiers: INotifier[]) {}

  notify(message: string): void {
    this.notifiers.forEach((n) => n.notify(message));
  }
}

// ─── High-level module ────────────────────────────────────────────────────────

// ✅ OrderServiceDIP depends ONLY on abstractions (IDatabase, INotifier).
// Concrete implementations are injected via the constructor.
// OrderService never knows (or cares) which DB or notifier is used.
class OrderServiceDIP {
  constructor(
    private readonly database: IDatabase,   // injected abstraction
    private readonly notifier: INotifier    // injected abstraction
  ) {}

  placeOrder(orderId: string, item: string): void {
    const orderData = `${item} [id=${orderId}]`;

    this.database.save(orderData);
    this.notifier.notify(`Your order has been placed: ${orderData}`);

    console.log(`[OrderService] Order placed: ${orderData}`);
  }

  getOrder(orderId: string): string {
    return this.database.find(orderId);
  }
}

// ─── Composition Root — wire up dependencies ─────────────────────────────────
console.log("=== DIP BEST PRACTICE ===\n");

// Scenario 1: Production — MySQL + Email
console.log("--- Scenario 1: MySQL + Email ---");
const mysqlService = new OrderServiceDIP(
  new MySQLDatabaseDIP(),
  new EmailNotifierDIP()
);
mysqlService.placeOrder("001", "Laptop");
console.log(mysqlService.getOrder("001"));

// Scenario 2: Different DB — swap to PostgreSQL, no OrderService changes
console.log("\n--- Scenario 2: PostgreSQL + SMS ---");
const pgService = new OrderServiceDIP(
  new PostgreSQLDatabase(),
  new SMSNotifier()
);
pgService.placeOrder("002", "Keyboard");
console.log(pgService.getOrder("002"));

// Scenario 3: Testing — InMemory DB + Composite notifier (Email + SMS)
console.log("\n--- Scenario 3: InMemory (testing) + Composite Notifier ---");
const testService = new OrderServiceDIP(
  new InMemoryDatabase(),
  new CompositeNotifier([new EmailNotifierDIP(), new SMSNotifier()])
);
testService.placeOrder("003", "Monitor");
console.log(testService.getOrder("003"));

// Benefits demonstrated:
// 1. ✅ OrderService is NEVER modified when switching DB or notifier
// 2. ✅ Each class is independently testable with mock implementations
// 3. ✅ New databases or notifiers added without touching existing code (OCP)
// 4. ✅ Dependencies are explicit and visible (constructor injection)
// 5. ✅ CompositeNotifier adds new behavior by composition, not modification
