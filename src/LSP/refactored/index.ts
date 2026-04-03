/**
 * ✅ РЕФАКТОРИНГ: Дотримання принципу підстановки Лісков (LSP)
 *
 * Рішення: Замість наслідування від одного "всемогутнього" класу —
 * використовуємо сегреговані інтерфейси (ISP + LSP разом).
 * Кожен тип процесора реалізує лише ті контракти, які він дійсно виконує.
 *
 * Принцип LSP: якщо S є підтипом T, то об'єкти типу T можна замінити
 * об'єктами типу S без порушення коректності програми.
 *
 * Сценарій: Система обробки платежів із різними провайдерами.
 */

// ─── Інтерфейси (контракти) ───────────────────────────────────────────────────

/** Будь-який провайдер, що може обробляти платежі */
interface IPaymentProcessor {
  readonly processorName: string;
  processPayment(amount: number): PaymentResult;
}

/** Окремий контракт для повернень — не всі провайдери його підтримують */
interface IRefundable {
  refundPayment(transactionId: string, amount: number): PaymentResult;
}

/** Провайдер з лімітами — явно оголошує своє обмеження */
interface ILimitedProcessor extends IPaymentProcessor {
  readonly maxTransactionAmount: number;
}

// ─── Value Objects ────────────────────────────────────────────────────────────

type PaymentStatus = "success" | "failed" | "pending";

interface PaymentResult {
  status: PaymentStatus;
  transactionId: string;
  amount: number;
  message: string;
  timestamp: Date;
}

function createResult(
  status: PaymentStatus,
  amount: number,
  message: string
): PaymentResult {
  return {
    status,
    transactionId: `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    amount,
    message,
    timestamp: new Date(),
  };
}

// ─── ✅ Реалізація 1: Стандартний процесор (підтримує все) ───────────────────

class StandardPaymentProcessor implements IPaymentProcessor, IRefundable {
  readonly processorName = "Standard Processor";

  processPayment(amount: number): PaymentResult {
    if (amount <= 0) {
      return createResult("failed", amount, "Amount must be positive");
    }
    return createResult("success", amount, `Payment of $${amount} processed successfully`);
  }

  refundPayment(transactionId: string, amount: number): PaymentResult {
    if (amount <= 0) {
      return createResult("failed", amount, "Refund amount must be positive");
    }
    return createResult("success", amount, `Refund of $${amount} for ${transactionId} completed`);
  }
}

// ─── ✅ Реалізація 2: Безкоштовний процесор (лише $0 транзакції) ──────────────

/**
 * ✅ LSP дотримано:
 * FreePaymentProcessor обробляє лише безкоштовні транзакції.
 * Замість кидання виключення — повертає коректний результат зі статусом.
 * Не реалізує IRefundable — бо безкоштовне не потребує повернення.
 * Клієнт може перевірити через `instanceof` або тип інтерфейсу.
 */
class FreePaymentProcessor implements IPaymentProcessor {
  readonly processorName = "Free Tier Processor";

  processPayment(amount: number): PaymentResult {
    if (amount !== 0) {
      return createResult(
        "failed",
        amount,
        `Free processor handles only $0 transactions. Got: $${amount}`
      );
    }
    return createResult("success", 0, "Free transaction registered successfully");
  }
}

// ─── ✅ Реалізація 3: Процесор з лімітом (явний контракт ліміту) ──────────────

/**
 * ✅ LSP дотримано:
 * LimitedPaymentProcessor відкрито декларує свій ліміт через інтерфейс.
 * Клієнт знає про обмеження ДО виклику методу.
 * Якщо сума перевищує ліміт — повертає failed, не мовчить і не обрізає.
 */
class LimitedPaymentProcessor implements ILimitedProcessor, IRefundable {
  readonly processorName = "Limited Processor";
  readonly maxTransactionAmount = 100;

  processPayment(amount: number): PaymentResult {
    if (amount <= 0) {
      return createResult("failed", amount, "Amount must be positive");
    }
    if (amount > this.maxTransactionAmount) {
      return createResult(
        "failed",
        amount,
        `Amount $${amount} exceeds limit of $${this.maxTransactionAmount}`
      );
    }
    return createResult("success", amount, `Limited payment of $${amount} processed`);
  }

  refundPayment(transactionId: string, amount: number): PaymentResult {
    if (amount > this.maxTransactionAmount) {
      return createResult(
        "failed",
        amount,
        `Refund $${amount} exceeds limit of $${this.maxTransactionAmount}`
      );
    }
    return createResult("success", amount, `Refund of $${amount} for ${transactionId} completed`);
  }
}

// ─── Guard-функції для безпечного звуження типу ───────────────────────────────

function isRefundable(processor: IPaymentProcessor): processor is IPaymentProcessor & IRefundable {
  return "refundPayment" in processor;
}

function isLimited(processor: IPaymentProcessor): processor is ILimitedProcessor {
  return "maxTransactionAmount" in processor;
}

// ─── Клієнтський код ──────────────────────────────────────────────────────────

/**
 * ✅ Функція працює з будь-яким IPaymentProcessor.
 * Підстановка будь-якого підтипу НЕ ламає логіку.
 * Додаткові можливості (refund) перевіряються безпечно через guards.
 */
function checkout(processor: IPaymentProcessor, amount: number): void {
  console.log(`\n▶ Using: ${processor.processorName}`);

  // Попереджаємо клієнта про ліміт ДО транзакції
  if (isLimited(processor)) {
    console.log(`  ℹ️  Max transaction: $${processor.maxTransactionAmount}`);
  }

  const result = processor.processPayment(amount);
  const icon = result.status === "success" ? "✅" : "❌";
  console.log(`  ${icon} [${result.status.toUpperCase()}] ${result.message}`);
  if (result.status === "success") {
    console.log(`  🔑 Transaction ID: ${result.transactionId}`);
  }

  // Повернення — лише якщо процесор це підтримує
  if (isRefundable(processor) && result.status === "success") {
    const refund = processor.refundPayment(result.transactionId, amount);
    const rIcon = refund.status === "success" ? "↩️ " : "❌";
    console.log(`  ${rIcon} [REFUND] ${refund.message}`);
  } else if (!isRefundable(processor)) {
    console.log(`  ℹ️  Refunds not supported by this processor`);
  }
}

// ─── Демонстрація ─────────────────────────────────────────────────────────────

console.log("=".repeat(60));
console.log("✅ РЕФАКТОРИНГ: Дотримання Liskov Substitution Principle");
console.log("=".repeat(60));

const processors: IPaymentProcessor[] = [
  new StandardPaymentProcessor(),
  new FreePaymentProcessor(),
  new LimitedPaymentProcessor(),
];

const testAmount = 75;
console.log(`\nТест: checkout з сумою $${testAmount} для всіх процесорів\n`);

for (const processor of processors) {
  checkout(processor, testAmount);
}

console.log("\n" + "-".repeat(60));
console.log("Тест: checkout з сумою $200 (перевищує ліміт LimitedProcessor)\n");

for (const processor of processors) {
  checkout(processor, 200);
}

console.log("\n" + "=".repeat(60));
console.log("🎯 Результат: кожен підтип безпечно замінює IPaymentProcessor.");
console.log("   Жоден клієнтський код не зламався. LSP дотримано.");
console.log("=".repeat(60));і