import { Target } from "./Target";
import { Adaptee } from "./Adaptee";
import { Adapter } from "./Adapter";

function clientCode(target: Target) {
    console.log(target.request());
}

console.log("Клієнт: Нормальна робота з Target:");
const target: Target = {
    request: () => "Цільовий об'єкт: Стандартна поведінка."
};
clientCode(target);

console.log("\n");

const adaptee = new Adaptee();
console.log("Клієнт: Adaptee має дивний інтерфейс:");
console.log(`Adaptee: ${adaptee.specificRequest()}`);

console.log("\n");

console.log("Клієнт: Робота через Адаптер:");
const adapter = new Adapter(adaptee);
clientCode(adapter);