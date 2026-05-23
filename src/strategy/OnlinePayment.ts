import { IPaymentStrategy } from './IPaymentStrategy';

export class OnlinePayment implements IPaymentStrategy {
  pay(amount: number): void {
    console.log(`Онлайн оплата (PayPal/LiqPay): ${amount} грн`);
  }
}
