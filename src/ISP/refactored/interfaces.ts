export interface FoodDelivery {
  deliverFood(order: string): void;
}

export interface PackageDelivery {
  deliverPackage(packageInfo: string): void;
}

export interface TaxiService {
  ridePassenger(passenger: string, destination: string): void;
}

export interface OrderManagement {
  trackOrder(orderId: string): string;
  cancelOrder(orderId: string): void;
}