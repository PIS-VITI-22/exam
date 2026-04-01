// Запуск антипатерну: один клас обробляє всю логіку
import { OrderService } from "./OrderService";

const service = new OrderService();

service.placeOrder({
  id: 101,
  customerName: "Alice",
  email: "alice@example.com",
  phone: "+380991234567",
  items: [
    { name: "Margherita Pizza", price: 12 },
    { name: "Cola", price: 3 },
  ],
  status: "pending",
});

service.placeOrder({
  id: 102,
  customerName: "Bob",
  email: "bob@example.com",
  phone: "+380997654321",
  items: [
    { name: "Burger", price: 9 },
    { name: "Fries", price: 4 },
    { name: "Water", price: 2 },
  ],
  status: "pending",
});

service.updateStatus(101, "delivering");
service.updateStatus(101, "delivered");
