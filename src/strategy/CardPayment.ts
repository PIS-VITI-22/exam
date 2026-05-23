import { IPaymentStrategy } from './IPaymentStrategy';

export class CardPayment implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`Оплата карткою: ${amount} грн`);
  }
}
