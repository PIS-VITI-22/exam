/**
 * Example 3: Factory Method with Configuration
 * Shows how factory methods can be parameterized
 */

import { Logistics, Transport } from '../src/creational/factory-method';
import { Truck, Ship, Airplane } from '../src/creational/factory-method';

/**
 * Configurable Logistics Factory
 */
class ConfigurableLogistics extends Logistics {
  private transportType: 'truck' | 'ship' | 'airplane';

  constructor(transportType: 'truck' | 'ship' | 'airplane') {
    super();
    this.transportType = transportType;
  }

  createTransport(): Transport {
    switch (this.transportType) {
      case 'truck':
        return new Truck();
      case 'ship':
        return new Ship();
      case 'airplane':
        return new Airplane();
      default:
        throw new Error('Unknown transport type');
    }
  }
}

function demonstrateConfigurableFactory() {
  console.log('===== Configurable Factory Method =====\n');

  const transports: Array<'truck' | 'ship' | 'airplane'> = ['truck', 'ship', 'airplane'];

  transports.forEach((type) => {
    console.log(`\nConfiguring logistics for ${type}:`);
    const logistics = new ConfigurableLogistics(type);
    logistics.planDelivery(`Cargo via ${type}`);
  });
}

demonstrateConfigurableFactory();
