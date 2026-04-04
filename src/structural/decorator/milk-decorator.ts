// milk-decorator.ts
import { CoffeeDecorator } from './coffee-decorator';

export class MilkDecorator extends CoffeeDecorator {
  getCost(): number {
    return super.getCost() + 15; // +15 грн за молоко
  }

  getDescription(): string {
    return `${super.getDescription()}, з молоком`;
  }
}