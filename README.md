# Interface Segregation Principle (ISP) — TypeScript

> **SOLID Принцип №4:** Клієнти не повинні залежати від інтерфейсів, які вони не використовують.
> — Robert C. Martin

---

## Зміст

- [Про принцип](#про-принцип)
- [Структура проєкту](#структура-проєкту)
- [Антипатерн](#антипатерн-порушення-isp)
- [Рефакторинг](#рефакторинг-дотримання-isp)
- [Порівняння підходів](#порівняння-підходів)
- [Як запустити](#як-запустити)

---

## Про принцип

**Interface Segregation Principle (ISP)** — четвертий принцип SOLID, сформульований Робертом Мартіном.

> *"Make fine-grained interfaces that are client-specific."*

### Що це означає на практиці:

- **Не** створюй великі "жирні" інтерфейси, які охоплюють все підряд.
- **Так**: розбий їх на невеликі, чітко сфокусовані контракти.
- Клас повинен реалізовувати **лише ті методи**, які він справді підтримує.

### Ознаки порушення ISP:

| Симптом | Що означає |
|---|---|
| `throw new Error("Not implemented")` | Клас змушений реалізовувати непотрібний метод |
| Порожні методи-заглушки | Інтерфейс містить зайві контракти |
| Каскадні зміни при додаванні методу | Інтерфейс занадто широкий |
| Важке мокування у тестах | Мок мусить реалізовувати багато непотрібного |

---

## Структура проєкту

```
exam/
├── src/
│   └── ISP/
│       ├── antipattern/
│       │   └── index.ts       # ❌ Порушення ISP — "жирний" інтерфейс
│       └── refactored/
│           └── index.ts       # ✅ Дотримання ISP — сегреговані інтерфейси
├── .editorconfig
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## Антипатерн: Порушення ISP

**Файл:** `src/ISP/antipattern/index.ts`

### Проблема — один "жирний" інтерфейс:

```typescript
// ❌ АНТИПАТЕРН: все в одному інтерфейсі
interface IWorker {
  work(): void;
  eat(): void;           // Потрібно лише людям
  sleep(): void;         // Потрібно лише людям
  writeCode(): void;     // Потрібно лише розробникам
  conductMeeting(): void;// Потрібно лише менеджерам
  repairEquipment(): void;// Потрібно лише технікам
  designUI(): void;      // Потрібно лише дизайнерам
}
```

### Наслідки для кожного класу:

```typescript
// ❌ Robot не їсть і не спить — але змушений реалізовувати!
class Robot implements IWorker {
  eat(): void {
    console.log("🤖 Cannot eat, ignoring..."); // Безглузда заглушка
  }
  sleep(): void {
    console.log("🤖 Cannot sleep, ignoring..."); // Безглузда заглушка
  }
  designUI(): void {
    throw new Error("Robot cannot design UI!"); // 💥 Runtime Error
  }
  // ...
}
```

### Діаграма проблеми:

```
IWorker (жирний інтерфейс)
├── work()
├── eat()            ←─── Robot реалізує порожньою заглушкою
├── sleep()          ←─── Robot реалізує порожньою заглушкою
├── writeCode()      ←─── Manager кидає Error
├── conductMeeting() ←─── Developer кидає Error
├── repairEquipment()←─── Developer, Manager кидають Error
└── designUI()       ←─── Robot, Manager кидають Error
```

---

## Рефакторинг: Дотримання ISP

**Файл:** `src/ISP/refactored/index.ts`

### Рішення — атомарні, сфокусовані інтерфейси:

```typescript
// ✅ Кожен інтерфейс — одна відповідальність
interface IWorkable       { work(): void; }
interface IFeedable       { eat(): void; }
interface ISleepable      { sleep(): void; }
interface ICodable        { writeCode(): void; }
interface IMeetingConductor { conductMeeting(): void; }
interface IRepairable     { repairEquipment(): void; }
interface IUIDesignable   { designUI(): void; }
```

### Складені типи через intersection types:

```typescript
// ✅ Гнучке комбінування без примусу
type IDeveloperContract = IWorkable & IFeedable & ISleepable & ICodable;
type IManagerContract   = IWorkable & IFeedable & ISleepable & IMeetingConductor;
type IRobotContract     = IWorkable & ICodable & IRepairable;
type IDesignerContract  = IWorkable & IFeedable & ISleepable & IUIDesignable;
```

### Тепер кожен клас — лише потрібне:

```typescript
// ✅ Robot: без eat() та sleep() — бо роботи не їдять і не сплять
class Robot implements IRobotContract {
  work():            void { console.log("🤖 Executing task..."); }
  writeCode():       void { console.log("🤖 Generating code..."); }
  repairEquipment(): void { console.log("🔧 Repairing with precision..."); }
  // Ніяких заглушок. Ніяких throw Error. Чисто.
}
```

### Поліморфізм через малі інтерфейси:

```typescript
// ✅ Функції залежать лише від того, що їм потрібно
function lunchBreak(feedable: IFeedable[]): void {
  feedable.forEach(f => f.eat()); // Robot сюди не потрапить
}

function codeReview(coders: ICodable[]): void {
  coders.forEach(c => c.writeCode()); // Manager сюди не потрапить
}
```

### Діаграма рішення:

```
IWorkable ──────────────────────────── всі реалізують
IFeedable ──────── Human, Manager, Designer (не Robot)
ISleepable ─────── Human, Manager, Designer (не Robot)
ICodable ────────── Developer, Robot, Fullstack
IMeetingConductor ── Manager
IRepairable ──────── Robot
IUIDesignable ────── Designer, Fullstack
```

---

## Порівняння підходів

| Критерій | ❌ Антипатерн | ✅ Рефакторинг |
|---|---|---|
| Розмір інтерфейсу | Один великий (7 методів) | 7 малих (по 1 методу) |
| Заглушки у класах | Присутні (`eat()` у Robot) | Відсутні |
| Runtime помилки | Можливі (`throw Error`) | Неможливі на рівні типів |
| Тестування | Мок реалізує 7 методів | Мок реалізує 1–2 методи |
| Додавання нового класу | Треба реалізувати всі 7 | Лише потрібні інтерфейси |
| Додавання нового методу | Зачіпає всі класи | Лише зацікавлені класи |
| Читабельність | Складно зрозуміти контракт | Одразу видно, що вміє клас |

---

## Як запустити

```bash
# Встановити залежності
npm install

# ❌ Запустити антипатерн (побачити помилки)
npm run antipattern

# ✅ Запустити рефакторинг (чиста робота)
npm run refactored

# Запустити обидва послідовно
npm run demo

# Перевірка типів без компіляції
npm run typecheck
```

### Очікуваний вивід антипатерну:

```
=== АНТИПАТЕРН: Жирний інтерфейс (ISP Violation) ===

👨‍💻 Developer: writing features...
⌨️  Developer: coding TypeScript...
❌ Помилка: Developer does not conduct meetings!
...
❌ Помилка: Robot cannot design UI!
...
❌ Помилка: Manager does not write code!
```

### Очікуваний вивід рефакторингу:

```
=== РЕФАКТОРИНГ: Дотримання ISP ===

📌 Робочий день розпочато:
  👨‍💻 Олег: виконую задачі зі спринту...
  📊 Ірина: координую команду та пріоритети...
  🤖 Bot-3000: виконую задачу з черги...
  🎨 Софія: опрацьовую дизайн-систему...
  🚀 Дмитро: розробляю і frontend, і backend...
...
🧪 Перевірка ізоляції контрактів:
  Олег       | код: ✅ | їсть: ✅ | наради: ❌ | дизайн: ❌ | ремонт: ❌
  Ірина      | код: ❌ | їсть: ✅ | наради: ✅ | дизайн: ❌ | ремонт: ❌
  Bot-3000   | код: ✅ | їсть: ❌ | наради: ❌ | дизайн: ❌ | ремонт: ✅
  Софія      | код: ❌ | їсть: ✅ | наради: ❌ | дизайн: ✅ | ремонт: ❌
  Дмитро     | код: ✅ | їсть: ✅ | наради: ❌ | дизайн: ✅ | ремонт: ❌
```

---

## Ключові висновки

1. **ISP — це про клієнтів, не про реалізації.** Питання не "який клас це реалізує?", а "хто від цього залежить?".

2. **Малі інтерфейси легше мокувати.** У тестах достатньо реалізувати лише 1–2 методи.

3. **ISP і SRP — синергія.** Малий інтерфейс = єдина відповідальність.

4. **Intersection types у TypeScript** дозволяють зручно комбінувати інтерфейси без порушення ISP.

5. **Відсутність `throw new Error("Not implemented")`** — найкраща ознака дотримання ISP.
