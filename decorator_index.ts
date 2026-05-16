/**
 * Structural Pattern: Decorator
 *
 * Дозволяє динамічно додавати нову поведінку до об'єктів,
 * обгортаючи їх у декоратори — класи-обгортки з однаковим інтерфейсом.
 */

// ─── Component Interface ───────────────────────────────────────────────────
/**
 * Базовий інтерфейс компонента, який визначає поведінку,
 * що може бути змінена декораторами.
 */
export interface Coffee {
  getCost(): number;
  getDescription(): string;
}

// ─── Concrete Components ───────────────────────────────────────────────────
/**
 * Конкретний компонент — базова реалізація інтерфейсу.
 */
export class SimpleCoffee implements Coffee {
  getCost(): number {
    return 10;
  }

  getDescription(): string {
    return "Проста кава";
  }
}

export class Espresso implements Coffee {
  getCost(): number {
    return 15;
  }

  getDescription(): string {
    return "Еспресо";
  }
}

// ─── Base Decorator ────────────────────────────────────────────────────────
/**
 * Базовий декоратор реалізує той самий інтерфейс, що й компонент.
 * Основна мета — зберігати посилання на загорнутий об'єкт
 * і делегувати йому всю реальну роботу.
 */
export abstract class CoffeeDecorator implements Coffee {
  protected wrappee: Coffee;

  constructor(coffee: Coffee) {
    this.wrappee = coffee;
  }

  getCost(): number {
    return this.wrappee.getCost();
  }

  getDescription(): string {
    return this.wrappee.getDescription();
  }
}

// ─── Concrete Decorators ───────────────────────────────────────────────────
/**
 * Конкретні декоратори додають поведінку до компонента,
 * перевизначаючи методи базового декоратора.
 */
export class MilkDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.wrappee.getCost() + 5;
  }

  getDescription(): string {
    return `${this.wrappee.getDescription()}, молоко`;
  }
}

export class SugarDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.wrappee.getCost() + 2;
  }

  getDescription(): string {
    return `${this.wrappee.getDescription()}, цукор`;
  }
}

export class WhipDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.wrappee.getCost() + 7;
  }

  getDescription(): string {
    return `${this.wrappee.getDescription()}, збиті вершки`;
  }
}

export class VanillaDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.wrappee.getCost() + 4;
  }

  getDescription(): string {
    return `${this.wrappee.getDescription()}, ваніль`;
  }
}

export class CaramelDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.wrappee.getCost() + 6;
  }

  getDescription(): string {
    return `${this.wrappee.getDescription()}, карамель`;
  }
}
