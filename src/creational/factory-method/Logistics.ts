/**
 * Creator Abstract Class
 * Declares the factory method that returns a Transport object
 */

import { Transport } from './Transport';

export abstract class Logistics {
  /**
   * Factory Method - Subclasses override this method to provide specific implementations
   */
  abstract createTransport(): Transport;

  /**
   * Business logic that depends on the Transport objects
   */
  planDelivery(cargo: string): void {
    const transport = this.createTransport();
    console.log(`Using ${transport.getType()} with capacity: ${transport.getCapacity()} tons`);
    transport.deliver(cargo);
  }
}
