import { PaymentStrategy } from "./strategy.interface";

export class CreditCardStrategy implements PaymentStrategy {
    constructor(private name: string, private cardNumber: string) {}

    pay(amount: number): void {
        console.log(`Paid ${amount} using Credit Card (Holder: ${this.name}, Number: ${this.cardNumber})`);
    }
}