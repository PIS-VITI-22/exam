import { SimpleCoffee } from './simple-coffee.js';
import { MilkDecorator } from './milk-decorator.js';
import { SugarDecorator } from './sugar-decorator.js';

function clientCode() {
  let coffee = new SimpleCoffee();
  console.log(`${coffee.getDescription()} -> Ціна: ${coffee.getCost()} грн`);

  coffee = new MilkDecorator(coffee);
  console.log(`${coffee.getDescription()} -> Ціна: ${coffee.getCost()} грн`);

  coffee = new SugarDecorator(coffee);
  console.log(`${coffee.getDescription()} -> Ціна: ${coffee.getCost()} грн`);
}

clientCode();