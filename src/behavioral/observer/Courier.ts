import { Observer } from './Observer';

export class Courier implements Observer {
  constructor(private readonly name: string) {}

  update(orderId: string, status: string): void {
    const actionable = ['PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY'];
    if (actionable.includes(status)) {
      console.log(
        `  [Courier - ${this.name}] Action required for order #${orderId}: ${status}`
      );
    }
  }
}
