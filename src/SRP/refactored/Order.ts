// Інтерфейс замовлення — просто опис даних
export interface Order {
  id: number;
  customerName: string;
  email: string;
  phone: string;
  items: { name: string; price: number }[];
  status: "pending" | "preparing" | "delivering" | "delivered";
}
