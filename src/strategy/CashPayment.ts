import { IPaymentStrategy } from './IPaymentStrategy';

export class CashPayment implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`Оплата готівкою: ${amount} грн`);
  }
}
