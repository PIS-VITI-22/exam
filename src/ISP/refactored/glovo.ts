import { FoodDelivery, PackageDelivery, OrderManagement } from './interfaces';


export class GlovoRefactored implements FoodDelivery, PackageDelivery, OrderManagement {
  deliverFood(order: string): void {
    console.log(`Доставка їжі: ${order}`);
  }

  deliverPackage(packageInfo: string): void {
    console.log(`Доставка пакунку: ${packageInfo}`);
  }

  trackOrder(orderId: string): string {
    return `Відстеження замовлення ${orderId}`;
  }

  cancelOrder(orderId: string): void {
    console.log(`Скасування замовлення ${orderId}`);
  }
}