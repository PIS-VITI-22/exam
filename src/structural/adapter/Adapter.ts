import { Target } from "./Target";
import { Adaptee } from "./Adaptee";

export class Adapter implements Target {
    private adaptee: Adaptee;

    constructor(adaptee: Adaptee) {
        this.adaptee = adaptee;
    }

    public request(): string {
        const result = this.adaptee.specificRequest().split("").reverse().join("");
        return `Адаптер: (ПЕРЕКЛАДЕНО) ${result}`;
    }
}