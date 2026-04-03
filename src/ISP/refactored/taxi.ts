import { TaxiService, OrderManagement } from './interfaces';

export class TaxiRefactored implements TaxiService, OrderManagement {
  ridePassenger(passenger: string, destination: string): void {
    console.log(`Забір пасажира ${passenger} до ${destination}`);
  }

  trackOrder(orderId: string): string {
    return `Відстеження поїздки ${orderId}`;
  }

  cancelOrder(orderId: string): void {
    console.log(`Скасування поїздки ${orderId}`);
  }
}