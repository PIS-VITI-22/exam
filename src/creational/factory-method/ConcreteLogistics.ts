/**
 * Concrete Creators
 * Each subclass implements the factory method to return a specific Transport
 */

import { Logistics } from './Logistics';
import { Transport } from './Transport';
import { Truck, Ship, Airplane } from './ConcreteTransport';

export class RoadLogistics extends Logistics {
  createTransport(): Transport {
    return new Truck();
  }
}

export class SeaLogistics extends Logistics {
  createTransport(): Transport {
    return new Ship();
  }
}

export class AirLogistics extends Logistics {
  createTransport(): Transport {
    return new Airplane();
  }
}
