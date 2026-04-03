import { Colleague } from './MediatorInterface';

export class Chef extends Colleague {
  cook(order: string): void {
    console.log(`Шеф-кухар: Готую ${order}`);
    this.mediator.notify(this, 'orderCooked', order);
  }
}