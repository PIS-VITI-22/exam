
import { RoundSocket } from "./target.js";
import { FlatPlug } from "./adaptee.js";

export class SocketAdapter implements RoundSocket {
    private adaptee: FlatPlug;

    constructor(adaptee: FlatPlug) {
        this.adaptee = adaptee;
    }

    public getRoundPin(): string {
        const result = this.adaptee.getFlatPin();
        return `Адаптер: перетворюю "${result}" на круглі контакти.`;
    }
}