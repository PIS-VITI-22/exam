import { Order } from "./Order";
import { OrderRepository } from "./OrderRepository";
import { NotificationService, statusLabels } from "./NotificationService";
import { InvoiceService } from "./InvoiceService";
import { DeliveryService } from "./DeliveryService";

// Оркестратор: координує роботу всіх сервісів, сам нічого не робить
export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly notificationService: NotificationService,
    private readonly invoiceService: InvoiceService,
    private readonly deliveryService: DeliveryService
  ) {}

  placeOrder(order: Order): void {
    this.orderRepository.save(order);

    const total = this.invoiceService.getTotal(order);

    this.notificationService.sendEmail(
      order,
      `Замовлення #${order.id} підтверджено`,
      `Привіт, ${order.customerName}! Ваше замовлення прийнято. Сума: ${total} грн`
    );
    this.notificationService.sendSms(
      order,
      `Замовлення #${order.id} отримано! Сума: ${total} грн`
    );
    this.notificationService.sendWhatsApp(
      order,
      `Привіт, ${order.customerName}! Ми отримали ваше замовлення і вже готуємо!`
    );

    this.invoiceService.generate(order);
    this.deliveryService.assignCourier(order);
  }

  updateStatus(id: number, status: Order["status"]): void {
    const order = this.orderRepository.updateStatus(id, status);
    if (!order) return;

    this.notificationService.sendSms(order, `Статус замовлення #${id} оновлено: ${statusLabels[status]}`);
    this.notificationService.sendWhatsApp(order, `Статус вашого замовлення: ${statusLabels[status]}`);
    this.deliveryService.trackStatus(order);
  }

  getOrders(): Order[] {
    return this.orderRepository.getAll();
  }
}
