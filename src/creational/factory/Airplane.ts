import { Vehicle } from './Vehicle';

/**
 * Concrete Product: Airplane
 */
export class Airplane implements Vehicle {
  name: string = 'Airplane';
  type: string = 'Air Vehicle';

  start(): void {
    console.log('✈️ Airplane engines are starting... Whoooosh!');
  }

  stop(): void {
    console.log('✈️ Airplane engines are stopping...');
  }

  drive(): void {
    console.log('✈️ Airplane is flying in the sky');
  }
}
