import { Transport } from '../../../../src/creational/factory/Transport';

export class Truck implements Transport {
    public deliver(): string {
        return "Доставка вантажу по суші (Вантажівка).";
    }
}
