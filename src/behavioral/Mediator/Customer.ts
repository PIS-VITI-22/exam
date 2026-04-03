import { Colleague } from './MediatorInterface';

export class Customer extends Colleague {
  placeOrder(order: string): void {
    console.log(`Клієнт: Роблю замовлення на ${order}`);
    this.mediator.notify(this, 'placeOrder', order);
  }

  receiveOrder(order: string): void {
    console.log(`Клієнт: Отримав ${order}`);
  }
}