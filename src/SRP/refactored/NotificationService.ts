import { Order } from "./Order";

const statusLabels: Record<string, string> = {
  pending: "очікує",
  preparing: "готується",
  delivering: "доставляється",
  delivered: "доставлено",
};

export { statusLabels };

// Відповідає лише за відправку сповіщень: Email, SMS, WhatsApp
export class NotificationService {
  sendEmail(order: Order, subject: string, body: string): void {
    console.log(`[EMAIL]    Кому: ${order.email}`);
    console.log(`[EMAIL]    Тема: ${subject}`);
    console.log(`[EMAIL]    Текст: ${body}\n`);
  }

  sendSms(order: Order, message: string): void {
    console.log(`[SMS]      Кому: ${order.phone}`);
    console.log(`[SMS]      Повідомлення: ${message}\n`);
  }

  sendWhatsApp(order: Order, message: string): void {
    console.log(`[WHATSAPP] Кому: ${order.phone}`);
    console.log(`[WHATSAPP] Повідомлення: ${message}\n`);
  }
}
