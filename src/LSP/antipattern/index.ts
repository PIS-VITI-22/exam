/**
 * ❌ АНТИПАТЕРН: Порушення принципу підстановки Лісков (LSP)
 *
 * Проблема: Підкласи змінюють поведінку базового класу таким чином,
 * що замінити базовий клас підкласом — неможливо без зміни логіки програми.
 *
 * Сценарій: Система обробки платежів.
 * Базовий клас `PaymentProcessor` має метод `processPayment`.
 * Підклас `FreePaymentProcessor` порушує контракт — кидає виключення
 * замість обробки, а `LimitedPaymentProcessor` мовчки ігнорує суму.
 */

// ─── Базовий клас ────────────────────────────────────────────────────────────

class PaymentProcessor {
  processPayment(amount: number): string {
    if (amount <= 0) throw new Error("Amount must be positive");
    return `✅ Processed payment of $${amount}`;
  }

  refundPayment(amount: number): string {
    if (amount <= 0) throw new Error("Amount must be positive");
    return `↩️  Refunded $${amount}`;
  }

  getBalance(): number {
    return 10_000;
  }
}

// ─── Підклас 1: порушує postcondition ─────────────────────────────────────────

class FreePaymentProcessor extends PaymentProcessor {
  /**
   * ❌ ПОРУШЕННЯ LSP:
   * Базовий клас обіцяє обробити будь-який платіж > 0.
   * Цей підклас кидає помилку — порушує postcondition контракту.
   * Код, що очікує `PaymentProcessor`, зламається.
   */
  override processPayment(amount: number): string {
    throw new Error("FreePaymentProcessor does not support paid transactions");
  }
}

// ─── Підклас 2: змінює invariant ──────────────────────────────────────────────

class LimitedPaymentProcessor extends PaymentProcessor {
  private readonly limit = 100;

  /**
   * ❌ ПОРУШЕННЯ LSP:
   * Базовий клас обіцяє обробляти будь-яку позитивну суму.
   * Цей підклас мовчки обрізає суму до ліміту без жодного сповіщення —
   * клієнт думає, що заплатив $500, але реально пройшло $100.
   */
  override processPayment(amount: number): string {
    const actualAmount = Math.min(amount, this.limit); // мовчазна зміна поведінки!
    return `✅ Processed payment of $${actualAmount} (limited from $${amount})`;
  }

  /**
   * ❌ ПОРУШЕННЯ LSP:
   * Базовий клас дозволяє повернення. Цей підклас — ні.
   * Але тип той самий — клієнт не може це передбачити.
   */
  override refundPayment(_amount: number): string {
    throw new Error("LimitedPaymentProcessor does not support refunds");
  }
}

// ─── Клієнтський код ──────────────────────────────────────────────────────────

/**
 * Ця функція очікує будь-який `PaymentProcessor` за принципом поліморфізму.
 * Але підстановка підкласів ЛАМАЄ логіку програми.
 */
function checkout(processor: PaymentProcessor, amount: number): void {
  console.log(`\n[Checkout] Attempting to pay $${amount}...`);

  try {
    const result = processor.processPayment(amount);
    console.log(result);

    const refund = processor.refundPayment(amount);
    console.log(refund);
  } catch (err) {
    console.error(`❌ RUNTIME ERROR (порушення LSP): ${(err as Error).message}`);
  }
}

// ─── Демонстрація ─────────────────────────────────────────────────────────────

console.log("=".repeat(60));
console.log("❌ АНТИПАТЕРН: Порушення Liskov Substitution Principle");
console.log("=".repeat(60));

const processors: PaymentProcessor[] = [
  new PaymentProcessor(),          // ✅ працює коректно
  new FreePaymentProcessor(),      // ❌ кидає виключення
  new LimitedPaymentProcessor(),   // ❌ мовчки змінює суму + кидає виключення на refund
];

for (const processor of processors) {
  console.log(`\n▶ Using: ${processor.constructor.name}`);
  checkout(processor, 500);
}

console.log("\n" + "=".repeat(60));
console.log("💥 Результат: однаковий інтерфейс — непередбачувана поведінка");
console.log("   Клієнтський код ЗЛАМАВСЯ без будь-яких змін у ньому.");
console.log("=".repeat(60));