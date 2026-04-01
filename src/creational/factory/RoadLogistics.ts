import { Logistics } from './Logistics';
import { Transport } from './Transport';
import { Truck } from './Truck';

export class RoadLogistics extends Logistics {
    public createTransport(): Transport {
        return new Truck();
    }
}