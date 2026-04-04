// sugar-decorator.ts

import { CoffeeDecorator } from './coffee-decorator';

export class SugarDecorator extends CoffeeDecorator {
  getCost(): number {
    return super.getCost() + 5; // +5 грн за цукор
  }

  getDescription(): string {
    return `${super.getDescription()}, з цукром`;
  }
}