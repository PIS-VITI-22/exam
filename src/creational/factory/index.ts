// Інтерфейс продукту
export interface Transport {
    deliver(): string;
}

// Конкретні продукти
export class Truck implements Transport {
    deliver(): string {
        return "Доставка вантажівкою по суші";
    }
}

export class Ship implements Transport {
    deliver(): string {
        return "Доставка судном по морю";
    }
}

// Абстрактний клас Фабрики (Creator)
export abstract class Logistics {
    public abstract createTransport(): Transport;

    public planDelivery(): string {
        const transport = this.createTransport();
        return `Логістика: ${transport.deliver()}`;
    }
}

// Конкретні Фабрики
export class RoadLogistics extends Logistics {
    public createTransport(): Transport {
        return new Truck();
    }
}

export class SeaLogistics extends Logistics {
    public createTransport(): Transport {
        return new Ship();
    }
}
