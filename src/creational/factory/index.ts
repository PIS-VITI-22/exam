// exam/src/creational/factory/index.ts

import { Logistics } from './Logistics';
import { RoadLogistics } from './RoadLogistics';
import { SeaLogistics } from './SeaLogistics';

function clientCode(logistics: Logistics) {
    console.log(logistics.planDelivery());
}

console.log("Додаток: Запуск логістики для наземних перевезень.");
clientCode(new RoadLogistics());

console.log("\nДодаток: Запуск логістики для морських перевезень.");
clientCode(new SeaLogistics());