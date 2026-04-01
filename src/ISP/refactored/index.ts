// ══════════════════════════════════════════════════════════════════════════════════════════════
//             ISP РЕФАКТОРИНГ: INTERFACE SEGREGATION PRINCIPLE (Найкраща Практика)
// ══════════════════════════════════════════════════════════════════════════════════════════════
//
// ✅ РІШЕННЯ:
//    Розділити великий інтерфейс на кілька малих, спеціалізованих інтерфейсів.
//    Кожен інтерфейс має одну відповідальність (Single Responsibility).
//    Класи реалізують ТІЛЬКИ ті інтерфейси, які їм потрібні.
// ══════════════════════════════════════════════════════════════════════════════════════════════

// ✅ ХОРОШО: Розщеплені, спеціалізовані інтерфейси

// Базовий інтерфейс: Людина працює
interface IWorkable {
  work(): void;
}

// Базовий інтерфейс: Людина їсть
interface IEatable {
  eat(): void;
}

// Базовий інтерфейс: Людина спить  
interface ISleepable {
  sleep(): void;
}

// Спеціалізований інтерфейс: Для програмування
interface ICodeable {
  code(): void;
  reviewCode(): void;
}

// Спеціалізований інтерфейс: Для дизайну
interface IDesignable {
  design(): void;
  createMockups(): void;
}

// Спеціалізований інтерфейс: Для управління
interface IManageable {
  manageTeam(): void;
  planSprint(): void;
}

// Спеціалізований інтерфейс: Для комунікації
interface ICommunicable {
  communicateWithClient(): void;
  reportProgress(): void;
}

// ══════════════════════════════════════════════════════════════════════════════════════════════

// ✅ РОЗРОБНИК: Реалізує тільки потрібні інтерфейси
class Developer implements IWorkable, IEatable, ISleepable, ICodeable {
  private name: string = "John Developer";
  private skills: string[] = ["TypeScript", "React", "Node.js"];
  
  work(): void {
    console.log("  📌 " + this.name + ": Починаю роботу (Стек: " + this.skills.join(", ") + ")");
  }
  
  eat(): void {
    console.log("  🍝 " + this.name + ": Обідаю");
  }
  
  sleep(): void {
    console.log("  😴 " + this.name + ": Сплю");
  }
  
  code(): void {
    console.log("  💻 " + this.name + ": Пишу чистий код на TypeScript");
  }
  
  reviewCode(): void {
    console.log("  👀 " + this.name + ": Оглядаю код колег, даю добрі рекомендації");
  }
}

// ✅ ДИЗАЙНЕР: Реалізує тільки потрібні інтерфейси
class Designer implements IWorkable, IEatable, ISleepable, IDesignable {
  private name: string = "Sarah Designer";
  private tools: string[] = ["Figma", "Adobe XD"];
  
  work(): void {
    console.log("  📌 " + this.name + ": Починаю роботу (Інструменти: " + this.tools.join(", ") + ")");
  }
  
  eat(): void {
    console.log("  🍝 " + this.name + ": Обідаю");
  }
  
  sleep(): void {
    console.log("  😴 " + this.name + ": Сплю");
  }
  
  design(): void {
    console.log("  🎨 " + this.name + ": Створюю сучасний UI дизайн");
  }
  
  createMockups(): void {
    console.log("  🖼️  " + this.name + ": Готую макети для розробників");
  }
}

// ✅ МЕНЕДЖЕР: Реалізує тільки потрібні інтерфейси
class Manager implements IWorkable, IEatable, ISleepable, IManageable, ICommunicable {
  private name: string = "Mike Manager";
  private team: string[] = ["John", "Sarah", "Alex"];
  
  work(): void {
    console.log("  📌 " + this.name + ": Планую роботу команди (Розмір: " + this.team.length + " осіб)");
  }
  
  eat(): void {
    console.log("  🍝 " + this.name + ": Ділові обіди з клієнтами");
  }
  
  sleep(): void {
    console.log("  😴 " + this.name + ": Сплю (думаю про стратегію)");
  }
  
  manageTeam(): void {
    console.log("  👥 " + this.name + ": Керую командою: " + this.team.join(", "));
  }
  
  planSprint(): void {
    console.log("  📋 " + this.name + ": Планую спринт на 2 тижні");
  }
  
  communicateWithClient(): void {
    console.log("  📞 " + this.name + ": Спілкуюся з клієнтом про вимоги");
  }
  
  reportProgress(): void {
    console.log("  📊 " + this.name + ": Звітую про прогрес до керівництва");
  }
}

// ✅ НОВИЙ РОЛЬ: Архітектор (Приклад розширення)
class Architect implements IWorkable, IEatable, ISleepable, ICodeable, IDesignable {
  private name: string = "Alex Architect";
  
  work(): void {
    console.log("  📌 " + this.name + ": Планую архітектуру системи");
  }
  
  eat(): void {
    console.log("  🍝 " + this.name + ": Обідаю із командою");
  }
  
  sleep(): void {
    console.log("  😴 " + this.name + ": Сплю");
  }
  
  code(): void {
    console.log("  💻 " + this.name + ": Пишу архітектурні компоненти");
  }
  
  reviewCode(): void {
    console.log("  👀 " + this.name + ": Оглядаю архітектуру коду");
  }
  
  design(): void {
    console.log("  🎨 " + this.name + ": Проектую архітектуру системи");
  }
  
  createMockups(): void {
    console.log("  📐 " + this.name + ": Створюю діаграми архітектури");
  }
}

// ══════════════════════════════════════════════════════════════════════════════════════════════
// ДЕМОНСТРАЦІЯ ISP
// ══════════════════════════════════════════════════════════════════════════════════════════════

console.log("\n🟢 ДЕМОНСТРАЦІЯ ISP (ПРАВИЛЬНО):\n");
console.log("════════════════════════════════════════════════════════════════════════════════════");

const developer = new Developer();
const designer = new Designer();
const manager = new Manager();
const architect = new Architect();

// Розробник
console.log("\n📝 РОЗРОБНИК:");
console.log("────────────────────────────────────────────────────────────────────────────────");
developer.work();
developer.code();
developer.reviewCode();
developer.eat();

// Дизайнер
console.log("\n🎨 ДИЗАЙНЕР:");
console.log("────────────────────────────────────────────────────────────────────────────────");
designer.work();
designer.design();
designer.createMockups();
designer.eat();

// Менеджер
console.log("\n👔 МЕНЕДЖЕР:");
console.log("────────────────────────────────────────────────────────────────────────────────");
manager.work();
manager.manageTeam();
manager.planSprint();
manager.communicateWithClient();
manager.reportProgress();

// Архітектор
console.log("\n🏗️  АРХІТЕКТОР:");
console.log("────────────────────────────────────────────────────────────────────────────────");
architect.work();
architect.code();
architect.design();
architect.createMockups();

console.log("\n────────────────────────────────────────────────────────────────────────────────");

// ══════════════════════════════════════════════════════════════════════════════════════════════
// ФУНКЦІЯ ДЛЯ ДЕМОНСТРАЦІЇ ПОЛІМОРФІЗМУ
// ══════════════════════════════════════════════════════════════════════════════════════════════

function startWorkDay(worker: IWorkable): void {
  worker.work();
}

function takeBreak(person: IEatable): void {
  person.eat();
}

function programmingTask(coder: ICodeable): void {
  coder.code();
  coder.reviewCode();
}

function designTask(designer: IDesignable): void {
  designer.design();
  designer.createMockups();
}

function managementTask(manager: IManageable): void {
  manager.manageTeam();
  manager.planSprint();
}

console.log("\n🔄 ДЕМОНСТРАЦІЯ ПОЛІМОРФІЗМУ (Функції очікують конкретні інтерфейси):");
console.log("────────────────────────────────────────────────────────────────────────────────");

console.log("\n📍 Початок робочого дня:");
startWorkDay(developer);
startWorkDay(designer);
startWorkDay(manager);

console.log("\n🍽️  Перерва на обід:");
takeBreak(developer);
takeBreak(designer);
takeBreak(manager);

console.log("\n💼 Завдання дня:");
programmingTask(developer);
designTask(designer);
managementTask(manager);

// Архітектор також може програмувати
console.log("\n🔄 Архітектор виконує програмування та дизайн:");
programmingTask(architect);
designTask(architect);

console.log("\n────────────────────────────────────────────────────────────────────────────────");

console.log("\n✅ ПЕРЕВАГИ ISP:\n");
console.log("  1. Кожен клас реалізує ТІЛЬКИ потрібні йому інтерфейси");
console.log("  2. Менше залежностей між компонентами");
console.log("  3. Легше тестувати - кожен тест цілиться на один визначений інтерфейс");
console.log("  4. Простіше розширювати функціональність");
console.log("  5. Більш чітка відповідальність кожного класу");
console.log("  6. Краще слідує принципам SOLID та Clean Code\n");

export {}; // робить файл модулем
