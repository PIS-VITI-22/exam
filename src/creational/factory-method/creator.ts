import { Transport } from "./product.interface";
import { Truck, Ship } from "./concrete-products";


export abstract class Logistics {
    public abstract createTransport(): Transport;

    public planDelivery(): string {
        const transport = this.createTransport();
        return `Логістика каже: ${transport.deliver()}`;
    }
}

export class RoadLogistics extends Logistics {
    public createTransport(): Transport { return new Truck(); }
}

export class SeaLogistics extends Logistics {
    public createTransport(): Transport { return new Ship(); }
}