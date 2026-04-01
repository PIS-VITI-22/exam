// Відповідає лише за зберігання та отримання замовлень
import { Order } from "./Order";

export class OrderRepository {
  private orders: Order[] = [];

  save(order: Order): void {
    this.orders.push(order);
  }

  updateStatus(id: number, status: Order["status"]): Order | undefined {
    const order = this.orders.find((o) => o.id === id);
    if (order) order.status = status;
    return order;
  }

  findById(id: number): Order | undefined {
    return this.orders.find((o) => o.id === id);
  }

  getAll(): Order[] {
    return this.orders;
  }
}
