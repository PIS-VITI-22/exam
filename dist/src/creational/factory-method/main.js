"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const creator_1 = require("./creator");
console.log("=== Запуск Factory Method ===");
const road = new creator_1.RoadLogistics();
console.log(road.planDelivery());
const sea = new creator_1.SeaLogistics();
console.log(sea.planDelivery());
