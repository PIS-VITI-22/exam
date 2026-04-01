// Антипатерн: один клас робить все — зберігання, сповіщення, чек, доставка

interface Order {
  id: number;
  customerName: string;
  email: string;
  phone: string;
  items: { name: string; price: number }[];
  status: "pending" | "preparing" | "delivering" | "delivered";
}

const statusLabels: Record<string, string> = {
  pending: "очікує",
  preparing: "готується",
  delivering: "доставляється",
  delivered: "доставлено",
};

// Один клас з чотирма відповідальностями — порушення SRP
class OrderService {
  private orders: Order[] = [];

  placeOrder(order: Order): void {
    this.orders.push(order);

    const total = order.items.reduce((sum, item) => sum + item.price, 0);

    console.log(`[EMAIL]    Кому: ${order.email}`);
    console.log(`[EMAIL]    Тема: Замовлення #${order.id} підтверджено`);
    console.log(`[EMAIL]    Текст: Привіт, ${order.customerName}! Ваше замовлення прийнято. Сума: ${total} грн\n`);

    console.log(`[SMS]      Кому: ${order.phone}`);
    console.log(`[SMS]      Повідомлення: Замовлення #${order.id} отримано! Сума: ${total} грн\n`);

    console.log(`[WHATSAPP] Кому: ${order.phone}`);
    console.log(`[WHATSAPP] Повідомлення: Привіт, ${order.customerName}! Ми отримали ваше замовлення і вже готуємо!\n`);

    console.log(`[ЧЕКА]     ========== ЧЕК #${order.id} ==========`);
    console.log(`[ЧЕКА]     Клієнт: ${order.customerName}`);
    order.items.forEach((item) =>
      console.log(`[ЧЕКА]     - ${item.name}: ${item.price} грн`)
    );
    console.log(`[ЧЕКА]     Разом: ${total} грн`);
    console.log(`[ЧЕКА]     ==========================================\n`);

    console.log(`[ДОСТАВКА] Призначаємо кур'єра для замовлення #${order.id}...`);
    console.log(`[ДОСТАВКА] Орієнтовний час доставки: 30-40 хвилин\n`);
  }

  updateStatus(id: number, status: Order["status"]): void {
    const order = this.orders.find((o) => o.id === id);
    if (!order) return;

    order.status = status;

    console.log(`[SMS]      Кому: ${order.phone}`);
    console.log(`[SMS]      Повідомлення: Статус замовлення #${id} оновлено: ${statusLabels[status]}\n`);

    console.log(`[WHATSAPP] Кому: ${order.phone}`);
    console.log(`[WHATSAPP] Повідомлення: Статус вашого замовлення: ${statusLabels[status]}\n`);

    if (status === "delivering") {
      console.log(`[ДОСТАВКА] Кур'єр забрав замовлення #${id}. Вже їде до вас.\n`);
    }
    if (status === "delivered") {
      console.log(`[ДОСТАВКА] Замовлення #${id} успішно доставлено!\n`);
    }
  }

  getOrders(): Order[] {
    return this.orders;
  }
}

export { OrderService, Order };
