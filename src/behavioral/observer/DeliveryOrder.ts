import { Observer } from './Observer';
import { Subject } from './Subject';

export type DeliveryStatus =
  | 'PENDING'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export class DeliveryOrder implements Subject {
  private observers: Observer[] = [];
  private status: DeliveryStatus = 'PENDING';

  constructor(public readonly orderId: string) {}

  subscribe(observer: Observer): void {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  unsubscribe(observer: Observer): void {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  notify(): void {
    for (const observer of this.observers) {
      observer.update(this.orderId, this.status);
    }
  }

  setStatus(status: DeliveryStatus): void {
    this.status = status;
    console.log(`\n[Order ${this.orderId}] Status changed to: ${status}`);
    this.notify();
  }

  getStatus(): DeliveryStatus {
    return this.status;
  }
}
