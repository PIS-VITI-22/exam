// Відповідає лише за генерацію чеку
import { Order } from "./Order";

export class InvoiceService {
  getTotal(order: Order): number {
    return order.items.reduce((sum, item) => sum + item.price, 0);
  }

  generate(order: Order): void {
    const total = this.getTotal(order);

    console.log(`[ЧЕКА]     ========== ЧЕК #${order.id} ==========`);
    console.log(`[ЧЕКА]     Клієнт: ${order.customerName}`);
    order.items.forEach((item) =>
      console.log(`[ЧЕКА]     - ${item.name}: ${item.price} грн`)
    );
    console.log(`[ЧЕКА]     Разом: ${total} грн`);
    console.log(`[ЧЕКА]     ==========================================\n`);
  }
}
