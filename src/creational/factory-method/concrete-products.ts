import { Transport } from "./product.interface";

export class Truck implements Transport {
    deliver(): string { return "Доставка фурою по шосе."; }
}

export class Ship implements Transport {
    deliver(): string { return "Доставка контейнеровозом по морю."; }
}