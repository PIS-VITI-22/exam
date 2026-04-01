import { Vehicle } from './Vehicle';

/**
 * Concrete Product: Car
 */
export class Car implements Vehicle {
  name: string = 'Car';
  type: string = 'Ground Vehicle';

  start(): void {
    console.log('🚗 Car engine is starting... Vroom!');
  }

  stop(): void {
    console.log('🚗 Car engine is stopping...');
  }

  drive(): void {
    console.log('🚗 Car is driving on the road');
  }
}
