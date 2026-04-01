import { RoadLogistics, SeaLogistics } from "./creator";

console.log("=== Запуск Factory Method ===");

const road = new RoadLogistics();
console.log(road.planDelivery());

const sea = new SeaLogistics();
console.log(sea.planDelivery());