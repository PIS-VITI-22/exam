import { Transport } from './Transport';

export class Ship implements Transport {
    public deliver(): string {
        return "Доставка вантажу морем (Корабель).";
    }
}
