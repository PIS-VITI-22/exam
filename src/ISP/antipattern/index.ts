
interface DeliveryService {
  deliverFood(order: string): void;
  deliverPackage(packageInfo: string): void;
  ridePassenger(passenger: string, destination: string): void;
  trackOrder(orderId: string): string;
  cancelOrder(orderId: string): void;
}

class GlovoAntipattern implements DeliveryService {
  deliverFood(order: string): void {
    console.log(`Доставка їжі: ${order}`);
  }

  deliverPackage(packageInfo: string): void {
    console.log(`Доставка пакунку: ${packageInfo}`);
  }

  ridePassenger(passenger: string, destination: string): void {
    throw new Error('Послуги таксі недоступні');
  }

  trackOrder(orderId: string): string {
    return `Відстеження замовлення ${orderId}`;
  }

  cancelOrder(orderId: string): void {
    console.log(`Скасування замовлення ${orderId}`);
  }
}

class TaxiAntipattern implements DeliveryService {
  deliverFood(order: string): void {
    throw new Error('Доставка їжі недоступна');
  }

  deliverPackage(packageInfo: string): void {
    throw new Error('Доставка пакунку недоступна');
  }

  ridePassenger(passenger: string, destination: string): void {
    console.log(`Забір пасажира ${passenger} до ${destination}`);
  }

  trackOrder(orderId: string): string {
    return `Відстеження поїздки ${orderId}`;
  }

  cancelOrder(orderId: string): void {
    console.log(`Скасування поїздки ${orderId}`);
  }
}

// Використання
console.log('=== АНТИПАТЕРН ===');
const glovo = new GlovoAntipattern();
glovo.deliverFood('Замовлення піци #123');

const taxi = new TaxiAntipattern();
taxi.ridePassenger('Іван', 'Аеропорт');