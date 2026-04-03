/**
 * ✅ BEST PRACTICE: Dependency Inversion Principle (DIP) — Correct Implementation
 *
 * Solution:
 *  - Introduce abstractions (interfaces) that both high-level and low-level modules depend on.
 *  - High-level `OrderService` depends ONLY on interfaces — never on concrete classes.
 *  - Concrete implementations are injected from outside (Constructor Injection).
 *  - We can swap any dependency without touching `OrderService`.
 *  - Unit testing becomes trivial with mock implementations.
 *
 * DIP states:
 *  A. High-level modules should NOT depend on low-level modules.
 *     Both should depend on abstractions (interfaces).
 *  B. Abstractions should NOT depend on details.
 *     Details (concrete classes) should depend on abstractions.
 */

// ═════════════════════════════════════════════════════════════════
// STEP 1 — Define abstractions (interfaces) — the "contract layer"
// Both high-level and low-level modules will depend on these.
// ═════════════════════════════════════════════════════════════════

interface IOrderRepository {
  save(order: Order): Promise<void>;
  findById(orderId: string): Promise<Order | null>;
}

interface INotificationService {
  notify(recipient: string, message: string): Promise<void>;
}

interface ILogger {
  info(message: string): void;
  error(message: string, err?: unknown): void;
}

// ─────────────────────────────────────────────
// Domain model
// ─────────────────────────────────────────────

interface Order {
  id: string;
  product: string;
  qty: number;
  email: string;
  createdAt: Date;
}

// ═════════════════════════════════════════════════════════════════
// STEP 2 — Concrete LOW-LEVEL implementations (details)
// Each implements the shared interface — they depend on the abstraction.
// ═════════════════════════════════════════════════════════════════

// ── Database implementations ──────────────────

class MySQLOrderRepository implements IOrderRepository {
  private store: Map<string, Order> = new Map();

  async save(order: Order): Promise<void> {
    this.store.set(order.id, order);
    console.log(`  [MySQLOrderRepository]   💾 Saved order "${order.id}" to MySQL`);
  }

  async findById(orderId: string): Promise<Order | null> {
    const order = this.store.get(orderId) ?? null;
    console.log(`  [MySQLOrderRepository]   🔍 Queried MySQL for "${orderId}" → ${order ? "found" : "not found"}`);
    return order;
  }
}

class PostgreSQLOrderRepository implements IOrderRepository {
  private store: Map<string, Order> = new Map();

  async save(order: Order): Promise<void> {
    this.store.set(order.id, order);
    console.log(`  [PostgreSQLOrderRepository] 💾 Saved order "${order.id}" to PostgreSQL`);
  }

  async findById(orderId: string): Promise<Order | null> {
    const order = this.store.get(orderId) ?? null;
    console.log(`  [PostgreSQLOrderRepository] 🔍 Queried PostgreSQL for "${orderId}" → ${order ? "found" : "not found"}`);
    return order;
  }
}

/** In-memory repository — perfect for unit tests */
class InMemoryOrderRepository implements IOrderRepository {
  public readonly store: Map<string, Order> = new Map();

  async save(order: Order): Promise<void> {
    this.store.set(order.id, order);
  }

  async findById(orderId: string): Promise<Order | null> {
    return this.store.get(orderId) ?? null;
  }
}

// ── Notification implementations ──────────────

class EmailNotificationService implements INotificationService {
  async notify(recipient: string, message: string): Promise<void> {
    console.log(`  [EmailNotificationService]  📧 → ${recipient}: "${message}"`);
  }
}

class SMSNotificationService implements INotificationService {
  async notify(recipient: string, message: string): Promise<void> {
    console.log(`  [SMSNotificationService]    📱 → ${recipient}: "${message}"`);
  }
}

class SlackNotificationService implements INotificationService {
  async notify(recipient: string, message: string): Promise<void> {
    console.log(`  [SlackNotificationService]  💬 → ${recipient}: "${message}"`);
  }
}

// ── Logger implementations ────────────────────

class PrefixedConsoleLogger implements ILogger {
  info(message: string): void {
    console.log(`  [ConsoleLogger] ℹ️  ${message}`);
  }
  error(message: string, err?: unknown): void {
    console.error(`  [ConsoleLogger] ❌ ${message}`, err ?? "");
  }
}

class SilentLogger implements ILogger {
  info(_message: string): void { /* intentionally silent — used in tests */ }
  error(_message: string, _err?: unknown): void { /* intentionally silent */ }
}

// ═════════════════════════════════════════════════════════════════
// STEP 3 — HIGH-LEVEL MODULE
// Depends ONLY on interfaces — zero knowledge of concrete classes.
// All dependencies are injected via constructor (Constructor Injection).
// ═════════════════════════════════════════════════════════════════

class OrderService {
  constructor(
    private readonly repository: IOrderRepository,       // ✅ depends on abstraction
    private readonly notifier: INotificationService,     // ✅ depends on abstraction
    private readonly logger: ILogger,                    // ✅ depends on abstraction
  ) {}

  async placeOrder(data: Omit<Order, "createdAt">): Promise<Order> {
    this.logger.info(`Placing order [${data.id}] — product: "${data.product}", qty: ${data.qty}`);

    const order: Order = { ...data, createdAt: new Date() };

    try {
      await this.repository.save(order);
      await this.notifier.notify(
        data.email,
        `Your order #${data.id} for "${data.product}" (×${data.qty}) has been placed!`,
      );
      this.logger.info(`Order [${data.id}] placed successfully ✓`);
      return order;
    } catch (err) {
      this.logger.error(`Failed to place order [${data.id}]`, err);
      throw err;
    }
  }

  async getOrder(orderId: string): Promise<Order | null> {
    this.logger.info(`Fetching order [${orderId}]`);
    const order = await this.repository.findById(orderId);
    if (!order) {
      this.logger.info(`Order [${orderId}] not found`);
    }
    return order;
  }
}

// ═════════════════════════════════════════════════════════════════
// STEP 4 — Lightweight Dependency Injection Container
// Wires abstractions to concrete implementations in ONE place.
// Swapping a dependency = changing a single line here.
// ═════════════════════════════════════════════════════════════════

class DIContainer {
  private static buildLogger(): ILogger {
    return new PrefixedConsoleLogger();
  }

  /** Production composition — MySQL + Email */
  static buildProductionService(): OrderService {
    return new OrderService(
      new MySQLOrderRepository(),
      new EmailNotificationService(),
      this.buildLogger(),
    );
  }

  /** Alternative production composition — PostgreSQL + SMS */
  static buildAlternativeService(): OrderService {
    return new OrderService(
      new PostgreSQLOrderRepository(),
      new SMSNotificationService(),
      this.buildLogger(),
    );
  }

  /** Test composition — in-memory repo, Slack notifier, silent logger */
  static buildTestService(): { service: OrderService; repo: InMemoryOrderRepository } {
    const repo = new InMemoryOrderRepository();
    const service = new OrderService(
      repo,
      new SlackNotificationService(),
      new SilentLogger(),
    );
    return { service, repo };
  }
}

// ═════════════════════════════════════════════════════════════════
// STEP 5 — DEMO: The same OrderService works with any combination
// ═════════════════════════════════════════════════════════════════

async function runDemo(): Promise<void> {
  const separator = "─".repeat(60);

  // ── Scenario A: Production — MySQL + Email ─────────────────────
  console.log(`\n${separator}`);
  console.log("  🏭  SCENARIO A — Production (MySQL + Email)");
  console.log(separator);

  const productionService = DIContainer.buildProductionService();

  const order1 = await productionService.placeOrder({
    id: "ORD-001",
    product: "MacBook Pro",
    qty: 1,
    email: "alice@example.com",
  });

  const fetched1 = await productionService.getOrder(order1.id);
  console.log(`  [Result] Retrieved:`, fetched1 ? `"${fetched1.product}" ✓` : "null");

  // ── Scenario B: Alternative stack — PostgreSQL + SMS ──────────
  console.log(`\n${separator}`);
  console.log("  🔄  SCENARIO B — Alternative (PostgreSQL + SMS)");
  console.log(separator);
  console.log("  ↳  Zero changes to OrderService — only wiring changed in DIContainer\n");

  const altService = DIContainer.buildAlternativeService();

  await altService.placeOrder({
    id: "ORD-002",
    product: "iPad Air",
    qty: 2,
    email: "+380441234567",
  });

  // ── Scenario C: Unit test — InMemory + Silent logger ──────────
  console.log(`\n${separator}`);
  console.log("  🧪  SCENARIO C — Unit Test (InMemory + SilentLogger)");
  console.log(separator);
  console.log("  ↳  No real DB, no real notifications — pure isolated test\n");

  const { service: testService, repo: testRepo } = DIContainer.buildTestService();

  await testService.placeOrder({
    id: "ORD-TEST-42",
    product: "AirPods Pro",
    qty: 3,
    email: "test@example.com",
  });

  // Verify state directly through the in-memory repo
  const savedOrder = await testRepo.findById("ORD-TEST-42");
  const passed = savedOrder?.product === "AirPods Pro" && savedOrder?.qty === 3;

  console.log(`  [Test]  Order saved to memory: ${savedOrder ? "✅ YES" : "❌ NO"}`);
  console.log(`  [Test]  Product matches:        ${passed ? "✅ PASS" : "❌ FAIL"}`);
  console.log(`  [Test]  Qty matches:            ${passed ? "✅ PASS" : "❌ FAIL"}`);

  // ── Summary ───────────────────────────────────────────────────
  console.log(`\n${separator}`);
  console.log("  📋  DIP SUMMARY");
  console.log(separator);
  console.log("  ✅  OrderService never imported a concrete class");
  console.log("  ✅  Swapped MySQL ↔ PostgreSQL without touching OrderService");
  console.log("  ✅  Swapped Email ↔ SMS ↔ Slack without touching OrderService");
  console.log("  ✅  Unit-tested with in-memory mocks — no side effects");
  console.log("  ✅  Open for extension, closed for modification (OCP achieved too)");
  console.log(`${separator}\n`);
}

runDemo().catch(console.error);