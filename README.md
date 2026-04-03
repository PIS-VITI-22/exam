# SOLID — Принцип інверсії залежностей (DIP)

> **Завдання:** Продемонструвати розуміння та застосування принципу інверсії залежностей — показати антипатерн і правильну реалізацію для створення гнучкої, масштабованої та чистої архітектури на TypeScript.

---

## Що таке DIP?

DIP — це остання літера в абревіатурі SOLID. Він складається з двох правил:

> **A.** Модулі верхнього рівня не повинні залежати від модулів нижнього рівня.
> Обидва повинні залежати від **абстракцій** (інтерфейсів).
>
> **B.** Абстракції не повинні залежати від деталей.
> Деталі (конкретні класи) повинні залежати від **абстракцій**.

Простіше кажучи — бізнес-логіка не повинна сама створювати собі базу даних, поштовий сервіс чи логер через `new`. Вона має знати лише *що* їй потрібно (інтерфейс), але не *як* це реалізовано всередині.

---

## Структура проєкту

```
exam/
├── src/
│   └── DIP/
│       ├── antipattern/
│       │   └── index.ts       ❌ порушення DIP — жорстке зв'язування
│       └── refactored/
│           └── index.ts       ✅ правильна реалізація — абстракції + DI
├── .editorconfig
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## ❌ Антипатерн — у чому проблема?

**Файл:** `src/DIP/antipattern/index.ts`

```typescript
class OrderService {
  // ❌ клас сам створює свої залежності через new
  private database = new MySQLDatabase();
  private notifier = new EmailNotifier();
  private logger   = new ConsoleLogger();
  ...
}
```

Виглядає просто і зрозуміло, але насправді це пастка. `OrderService` намертво прив'язаний до конкретних реалізацій. Хочеш замінити MySQL на PostgreSQL — лізеш у середину класу. Хочеш написати юніт-тест — реальна база даних і реальний email нікуди не дінуться.

| Проблема | Наслідок |
|---|---|
| `OrderService` сам створює залежності | Неможливо замінити без зміни класу |
| Захардкоджена `MySQLDatabase` | Перехід на PostgreSQL ламає `OrderService` |
| Захардкоджений `EmailNotifier` | Додати SMS — треба лізти в бізнес-логіку |
| Жодних інтерфейсів | Неможливо підмінити моком для тестів |
| Порушує і OCP теж | Кожна нова вимога = переписування коду |

### Граф залежностей (антипатерн)

```
OrderService  ──▶  MySQLDatabase      (конкретний клас)
              ──▶  EmailNotifier      (конкретний клас)
              ──▶  ConsoleLogger      (конкретний клас)
```

Модуль верхнього рівня напряму залежить від деталей реалізації. Крихко, нетестовано, негнучко.

---

## ✅ Правильна реалізація

**Файл:** `src/DIP/refactored/index.ts`

### Крок 1 — Оголошуємо інтерфейси (абстракції)

```typescript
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
```

### Крок 2 — Конкретні класи реалізують інтерфейси

```typescript
class MySQLOrderRepository      implements IOrderRepository { ... }
class PostgreSQLOrderRepository implements IOrderRepository { ... }
class InMemoryOrderRepository   implements IOrderRepository { ... }

class EmailNotificationService  implements INotificationService { ... }
class SMSNotificationService    implements INotificationService { ... }
class SlackNotificationService  implements INotificationService { ... }
```

### Крок 3 — `OrderService` залежить ТІЛЬКИ від інтерфейсів

```typescript
class OrderService {
  constructor(
    private readonly repository: IOrderRepository,     // ✅ абстракція
    private readonly notifier:   INotificationService, // ✅ абстракція
    private readonly logger:     ILogger,              // ✅ абстракція
  ) {}
  ...
}
```

Тепер `OrderService` взагалі не знає, яка там база чи який нотифікатор. Він просто викликає методи інтерфейсу — і більше нічого.

### Крок 4 — DI Container збирає все в одному місці

```typescript
class DIContainer {
  static buildProductionService(): OrderService {
    return new OrderService(
      new MySQLOrderRepository(),
      new EmailNotificationService(),
      new PrefixedConsoleLogger(),
    );
  }

  static buildAlternativeService(): OrderService {
    return new OrderService(
      new PostgreSQLOrderRepository(), // ← замінили БД, OrderService не чіпали
      new SMSNotificationService(),    // ← замінили нотифікатор, OrderService не чіпали
      new PrefixedConsoleLogger(),
    );
  }

  static buildTestService() {
    const repo = new InMemoryOrderRepository(); // ← жодної реальної БД
    return {
      service: new OrderService(repo, new SlackNotificationService(), new SilentLogger()),
      repo,
    };
  }
}
```

### Граф залежностей (після рефакторингу)

```
                   «interface»            «interface»          «interface»
OrderService ──▶  IOrderRepository   INotificationService      ILogger
                       ▲                     ▲                    ▲
              ┌────────┴────────┐    ┌───────┴──────┐       ┌────┴──────┐
           MySQL  PostgreSQL  InMem  Email  SMS  Slack   Console  Silent
```

І `OrderService`, і всі конкретні класи залежать від абстракцій. Гнучко, тестовано, масштабовано.

---

## Порівняння підходів

| Критерій | ❌ Антипатерн | ✅ Правильна реалізація |
|---|---|---|
| Напрямок залежностей | Верхній → Нижній (конкретний) | Обидва → Абстракція (інтерфейс) |
| Заміна БД | Треба змінювати `OrderService` | Один рядок у `DIContainer` |
| Заміна нотифікатора | Треба змінювати `OrderService` | Один рядок у `DIContainer` |
| Юніт-тести | Неможливі без реальної БД і пошти | Легко через `InMemoryOrderRepository` |
| Додавання нової реалізації | Ризик зламати щось існуюче | Нульовий вплив на поточний код |
| Дотримується OCP | ❌ Ні | ✅ Так |
| Дотримується SRP | ❌ Частково | ✅ Так |

---

## Запуск

```bash
# Встановити залежності
npm install

# Запустити антипатерн
npm run antipattern

# Запустити правильну реалізацію (3 сценарії)
npm run refactored
```

### Очікуваний вивід — рефакторинг

```
────────────────────────────────────────────────────────────
  🏭  SCENARIO A — Production (MySQL + Email)
────────────────────────────────────────────────────────────
  [MySQLOrderRepository]     💾 Saved order "ORD-001" to MySQL
  [EmailNotificationService] 📧 → alice@example.com: "Your order..."

────────────────────────────────────────────────────────────
  🔄  SCENARIO B — Alternative (PostgreSQL + SMS)
────────────────────────────────────────────────────────────
  ↳  Zero changes to OrderService — only wiring changed in DIContainer
  [PostgreSQLOrderRepository] 💾 Saved order "ORD-002" to PostgreSQL
  [SMSNotificationService]    📱 → +380441234567: "Your order..."

────────────────────────────────────────────────────────────
  🧪  SCENARIO C — Unit Test (InMemory + SilentLogger)
────────────────────────────────────────────────────────────
  ↳  No real DB, no real notifications — pure isolated test
  [Test]  Order saved to memory: ✅ YES
  [Test]  Product matches:        ✅ PASS
  [Test]  Qty matches:            ✅ PASS
```

---

## Основні висновки

1. **Залежати від інтерфейсів, а не від класів** — головне правило DIP.
2. **Constructor Injection** — найчистіший спосіб передати залежності ззовні.
3. **DI Container** — єдине місце де відбувається "зшивання". Змінив там — змінив скрізь.
4. **Якщо не можеш підмінити моком — DIP порушено.** Тестованість це сигнал про якість архітектури.
5. **DIP автоматично виконує OCP** — нові реалізації додаються без жодних змін в існуючому коді.

---

*TypeScript · SOLID · Design Patterns · Clean Architecture*