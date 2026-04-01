import { Vehicle } from './Vehicle';
import { Car } from './Car';
import { Airplane } from './Airplane';

/**
 * Vehicle Type Union
 */
export type VehicleType = 'car' | 'airplane';

/**
 * Factory Class
 * Encapsulates object creation logic
 */
export class VehicleFactory {
  /**
   * Static factory method
   * Creates and returns a vehicle based on the given type
   *
   * @param type - The type of vehicle to create
   * @returns Vehicle instance
   * @throws Error if vehicle type is unknown
   */
  public static createVehicle(type: VehicleType): Vehicle {
    switch (type.toLowerCase()) {
      case 'car':
        return new Car();
      case 'airplane':
        return new Airplane();
      default:
        throw new Error(`Unknown vehicle type: ${type}`);
    }
  }
}
