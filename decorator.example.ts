/**
 * Приклади використання структурного патерну Decorator
 *
 * Патерн Decorator дозволяє динамічно розширювати поведінку об'єктів,
 * уникаючи вибухового зростання ієрархії класів через спадкування.
 */

import {
  Coffee,
  SimpleCoffee,
  Espresso,
  MilkDecorator,
  SugarDecorator,
  WhipDecorator,
  VanillaDecorator,
  CaramelDecorator,
} from "../src/structural/decorator";

// ─── Helper ────────────────────────────────────────────────────────────────
function printOrder(label: string, coffee: Coffee): void {
  console.log(`\n☕ ${label}`);
  console.log(`   Склад:  ${coffee.getDescription()}`);
  console.log(`   Ціна:   ${coffee.getCost()} грн`);
}

// ─── Приклад 1: Проста кава без добавок ───────────────────────────────────
console.log("═══════════════════════════════════════════════");
console.log("     Патерн Decorator — Кав'ярня «Декор»       ");
console.log("═══════════════════════════════════════════════");

const simpleCoffee = new SimpleCoffee();
printOrder("Замовлення #1 — Проста кава", simpleCoffee);

// ─── Приклад 2: Кава з молоком та цукром ──────────────────────────────────
let coffeeWithMilkAndSugar: Coffee = new SimpleCoffee();
coffeeWithMilkAndSugar = new MilkDecorator(coffeeWithMilkAndSugar);
coffeeWithMilkAndSugar = new SugarDecorator(coffeeWithMilkAndSugar);
printOrder("Замовлення #2 — Кава з молоком і цукром", coffeeWithMilkAndSugar);

// ─── Приклад 3: Еспресо з повним набором ──────────────────────────────────
let fancyEspresso: Coffee = new Espresso();
fancyEspresso = new MilkDecorator(fancyEspresso);
fancyEspresso = new WhipDecorator(fancyEspresso);
fancyEspresso = new CaramelDecorator(fancyEspresso);
fancyEspresso = new VanillaDecorator(fancyEspresso);
printOrder("Замовлення #3 — Fancy Espresso", fancyEspresso);

// ─── Приклад 4: Подвійний цукор (декоратор застосовано двічі) ─────────────
let doubleSugar: Coffee = new SimpleCoffee();
doubleSugar = new SugarDecorator(doubleSugar);
doubleSugar = new SugarDecorator(doubleSugar); // декоратор застосовано вдруге
printOrder("Замовлення #4 — Кава з подвійним цукром", doubleSugar);

// ─── Приклад 5: Динамічне складання замовлення ────────────────────────────
function buildCustomCoffee(
  base: Coffee,
  options: {
    milk?: boolean;
    sugar?: boolean;
    whip?: boolean;
    vanilla?: boolean;
    caramel?: boolean;
  }
): Coffee {
  let result: Coffee = base;
  if (options.milk) result = new MilkDecorator(result);
  if (options.sugar) result = new SugarDecorator(result);
  if (options.whip) result = new WhipDecorator(result);
  if (options.vanilla) result = new VanillaDecorator(result);
  if (options.caramel) result = new CaramelDecorator(result);
  return result;
}

const customOrder = buildCustomCoffee(new Espresso(), {
  milk: true,
  whip: true,
  caramel: true,
});
printOrder("Замовлення #5 — Власне замовлення", customOrder);

// ─── Порівняння базової та декорованої версій ─────────────────────────────
console.log("\n─── Порівняння ───────────────────────────────");
const base = new Espresso();
const decorated = new CaramelDecorator(new WhipDecorator(new MilkDecorator(new Espresso())));

console.log(`Базовий еспресо:     ${base.getCost()} грн`);
console.log(`Декорований еспресо: ${decorated.getCost()} грн`);
console.log(`Надбавка за добавки: ${decorated.getCost() - base.getCost()} грн`);

console.log("\n═══════════════════════════════════════════════\n");
