/**
 * Concrete Product implementations
 */

import { Transport } from './Transport';

export class Truck implements Transport {
  deliver(cargo: string): void {
    console.log(`🚚 Truck is delivering: ${cargo}`);
  }

  getCapacity(): number {
    return 20;
  }

  getType(): string {
    return 'Truck';
  }
}

export class Ship implements Transport {
  deliver(cargo: string): void {
    console.log(`🚢 Ship is delivering: ${cargo}`);
  }

  getCapacity(): number {
    return 500;
  }

  getType(): string {
    return 'Ship';
  }
}

export class Airplane implements Transport {
  deliver(cargo: string): void {
    console.log(`✈️ Airplane is delivering: ${cargo}`);
  }

  getCapacity(): number {
    return 50;
  }

  getType(): string {
    return 'Airplane';
  }
}
