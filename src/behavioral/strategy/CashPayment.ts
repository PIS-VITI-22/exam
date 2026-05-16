import { PaymentStrategy } from "./PaymentStrategy";

export class CashPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Оплата готівкою на суму ${amount} грн`);
  }
}
