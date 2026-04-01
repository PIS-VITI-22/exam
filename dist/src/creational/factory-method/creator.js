"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeaLogistics = exports.RoadLogistics = exports.Logistics = void 0;
const concrete_products_1 = require("./concrete-products");
class Logistics {
    planDelivery() {
        const transport = this.createTransport();
        return `Логістика каже: ${transport.deliver()}`;
    }
}
exports.Logistics = Logistics;
class RoadLogistics extends Logistics {
    createTransport() { return new concrete_products_1.Truck(); }
}
exports.RoadLogistics = RoadLogistics;
class SeaLogistics extends Logistics {
    createTransport() { return new concrete_products_1.Ship(); }
}
exports.SeaLogistics = SeaLogistics;
