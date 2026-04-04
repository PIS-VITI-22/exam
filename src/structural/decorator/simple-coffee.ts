import { Coffee } from './coffee.interface';

export class SimpleCoffee implements Coffee {
  getCost(): number {
    return 30; // Базова ціна кави в грн
  }

  getDescription(): string {
    return 'Звичайна кава';
  }
}