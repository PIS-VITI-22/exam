import { PaymentStrategy } from "./PaymentStrategy";

export class CardPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Оплата карткою на суму ${amount} грн`);
  }
}
