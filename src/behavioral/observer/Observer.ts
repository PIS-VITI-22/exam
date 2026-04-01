export interface Observer {
  update(orderId: string, status: string): void;
}
