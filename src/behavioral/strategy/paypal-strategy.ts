import { PaymentStrategy } from "./strategy.interface";

export class PayPalStrategy implements PaymentStrategy {
    constructor(private email: string) {}

    pay(amount: number): void {
        console.log(`Paid ${amount} using PayPal (Account: ${this.email})`);
    }
}