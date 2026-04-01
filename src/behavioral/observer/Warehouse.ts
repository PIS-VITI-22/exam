import { Observer } from './Observer';

export class Warehouse implements Observer {
  update(orderId: string, status: string): void {
    if (status === 'PICKED_UP' || status === 'CANCELLED') {
      console.log(
        `  [Warehouse] Order #${orderId} left the warehouse. Status: ${status}`
      );
    }
  }
}
