"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ship = exports.Truck = void 0;
class Truck {
    deliver() { return "Доставка фурою по шосе."; }
}
exports.Truck = Truck;
class Ship {
    deliver() { return "Доставка контейнеровозом по морю."; }
}
exports.Ship = Ship;
