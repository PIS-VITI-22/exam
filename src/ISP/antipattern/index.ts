// ═══════════════════════════════════════════════════════════════════════════════════
//                     АНТИПАТЕРН: FAT INTERFACE (Погана Практика)
// ═══════════════════════════════════════════════════════════════════════════════════
//
// ❌ ПРОБЛЕМА:
//    Один великий "жирний" інтерфейс заставляє ВСІ класи реалізувати ВСІ методи,
//    навіть ті, які їм не потрібні. Це призводить до:
//    • Змушувальної реалізації непотрібних методів
//    • Кидання помилок у невикористовуваних методах
//    • Тісних зв'язків між компонентами
//    • Складності тестування
// ═══════════════════════════════════════════════════════════════════════════════════

// ❌ ПОГАНА ПРАКТИКА: Один великий інтерфейс для всіх операцій
interface FatWorker {
  // Базові операції
  work(): void;
  eat(): void;
  sleep(): void;
  
  // Робота розробника
  code(): void;
  
  // Робота дизайнера
  design(): void;
  
  // Роботи менеджера
  manageTeam(): void;
  budgetPlanning(): void;
  clientCommunication(): void;
}

// Розробник вимушений імплементувати всі методи,
// в тому числі ті, які їм не потрібні
class Developer implements FatWorker {
  private name: string = "John Developer";
  
  work(): void {
    console.log("  📌 " + this.name + ": Починаю роботу");
  }
  
  eat(): void {
    console.log("  🍝 " + this.name + ": Обідаю");
  }
  
  sleep(): void {
    console.log("  😴 " + this.name + ": Сплю");
  }
  
  code(): void {
    console.log("  💻 " + this.name + ": Пишу код на TypeScript");
  }
  
  // ❌ ПРОБЛЕМА: Розробник не проектує, але мусить реалізувати цей метод!
  design(): void {
    throw new Error("❌ " + this.name + " не може проектувати!");
  }
  
  // ❌ ПРОБЛЕМА: Розробник не управляє командою, але мусить реалізувати!
  manageTeam(): void {
    throw new Error("❌ " + this.name + " не керує командою!");
  }
  
  budgetPlanning(): void {
    throw new Error("❌ " + this.name + " не планує бюджет!");
  }
  
  clientCommunication(): void {
    throw new Error("❌ " + this.name + " не спілкується з клієнтами!");
  }
}

// Дизайнер також вимушений імплементувати непотрібні методи
class Designer implements FatWorker {
  private name: string = "Sarah Designer";
  
  work(): void {
    console.log("  📌 " + this.name + ": Починаю роботу");
  }
  
  eat(): void {
    console.log("  🍝 " + this.name + ": Обідаю");
  }
  
  sleep(): void {
    console.log("  😴 " + this.name + ": Сплю");
  }
  
  // ❌ ПРОБЛЕМА: Дизайнер не пише код, але мусить реалізувати!
  code(): void {
    throw new Error("❌ " + this.name + " не пише код!");
  }
  
  design(): void {
    console.log("  🎨 " + this.name + ": Створюю красивий UI дизайн");
  }
  
  manageTeam(): void {
    throw new Error("❌ " + this.name + " не керує командою!");
  }
  
  budgetPlanning(): void {
    throw new Error("❌ " + this.name + " не планує бюджет!");
  }
  
  clientCommunication(): void {
    throw new Error("❌ " + this.name + " не спілкується з клієнтами!");
  }
}

// Менеджер також вимушений імплементувати всі методи
class Manager implements FatWorker {
  private name: string = "Mike Manager";
  
  work(): void {
    console.log("  📌 " + this.name + ": Починаю роботу");
  }
  
  eat(): void {
    console.log("  🍝 " + this.name + ": Ділові обіди з клієнтами");
  }
  
  sleep(): void {
    console.log("  😴 " + this.name + ": Сплю (або думаю про проект)");
  }
  
  // ❌ ПРОБЛЕМА: Менеджер не пише код, але мусить реалізувати!
  code(): void {
    throw new Error("❌ " + this.name + " не пише код!");
  }
  
  // ❌ ПРОБЛЕМА: Менеджер не проектує, але мусить реалізувати!
  design(): void {
    throw new Error("❌ " + this.name + " не проектує UI!");
  }
  
  manageTeam(): void {
    console.log("  👥 " + this.name + ": Керую командою розробників");
  }
  
  budgetPlanning(): void {
    console.log("  💰 " + this.name + ": Планую бюджет проекту");
  }
  
  clientCommunication(): void {
    console.log("  📞 " + this.name + ": Спілкуюся з клієнтами");
  }
}

// ═══════════════════════════════════════════════════════════════════════════════════
// ДЕМОНСТРАЦІЯ ПРОБЛЕМИ
// ═══════════════════════════════════════════════════════════════════════════════════

console.log("\n🔴 ДЕМОНСТРАЦІЯ FAT INTERFACE ПРОБЛЕМИ:\n");
console.log("─────────────────────────────────────────────────────────────────────────────");

const dev = new Developer();
const designer = new Designer();
const manager = new Manager();

// Правильна робота
console.log("\n✓ Видобування правильних методів:\n");
dev.work();
dev.code();

designer.work();
designer.design();

manager.work();
manager.manageTeam();
manager.clientCommunication();

// Демонстрація помилок
console.log("\n\n❌ Спроба викликати методи, що не мають сенсу:\n");

try {
  console.log("\nПопытка заставити розробника проектувати:");
  dev.design();
} catch (error) {
  console.log("  💥 " + (error as Error).message);
}

try {
  console.log("\nПопытка заставити менеджера писати код:");
  manager.code();
} catch (error) {
  console.log("  💥 " + (error as Error).message);
}

try {
  console.log("\nПопытка заставити дизайнера керувати командою:");
  designer.manageTeam();
} catch (error) {
  console.log("  💥 " + (error as Error).message);
}

console.log("\n─────────────────────────────────────────────────────────────────────────────");
console.log("\n❌ ПРОБЛЕМИ ЦЬОГо ПІДХОДУ:\n");
console.log("  1. Порушення принципу Liskov Substitution Principle (LSP)");
console.log("  2. Примусові реалізації методів, що кидають помилки");
console.log("  3. Класи залежать від методів, які вони не використовують");
console.log("  4. Складно розширювати код без впливу на інші класи");
console.log("  5. Важко тестувати класи, коли половина методів викидає помилки\n");

export {}; // робить файл модулем