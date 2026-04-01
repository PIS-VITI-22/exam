import { Logistics } from './Logistics';
import { Transport } from './Transport';
import { Ship } from './Ship';

export class SeaLogistics extends Logistics {
    public createTransport(): Transport {
        return new Ship();
    }
}