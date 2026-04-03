import { Colleague } from './MediatorInterface';

export class Waiter extends Colleague {
  takeOrder(order: string): void {
    console.log(`Офіціант: Приймаю замовлення на ${order}`);
    this.mediator.notify(this, 'orderTaken', order);
  }

  serve(order: string): void {
    console.log(`Офіціант: Подаю ${order}`);
    this.mediator.notify(this, 'orderServed', order);
  }
}