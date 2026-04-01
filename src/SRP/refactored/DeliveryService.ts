// Відповідає лише за логіку доставки
import { Order } from "./Order";

export class DeliveryService {
  assignCourier(order: Order): void {
    console.log(`[ДОСТАВКА] Призначаємо кур'єра для замовлення #${order.id}...`);
    console.log(`[ДОСТАВКА] Орієнтовний час доставки: 30-40 хвилин\n`);
  }

  trackStatus(order: Order): void {
    if (order.status === "delivering") {
      console.log(`[ДОСТАВКА] Кур'єр забрав замовлення #${order.id}. Вже їде до вас.\n`);
    }
    if (order.status === "delivered") {
      console.log(`[ДОСТАВКА] Замовлення #${order.id} успішно доставлено!\n`);
    }
  }
}
