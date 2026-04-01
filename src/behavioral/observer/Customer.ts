import { Observer } from './Observer';

export class Customer implements Observer {
  constructor(private readonly name: string) {}

  update(orderId: string, status: string): void {
    console.log(
      `  [Customer - ${this.name}] Your order #${orderId} is now: ${status}`
    );
  }
}
