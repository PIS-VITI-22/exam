import {IAggregator, IIterator} from "./index";
import {MakarIterator} from "./MakarIterator";

export class WordsCollection implements IAggregator {

    private items: string[] = [];

    constructor(items: string[] = []) {
        this.items = items;
    }

    public getItems(): string[] {
        return this.items;
    }

    public getCount(): number {
        return this.items.length;
    }

    public addItem(item: string): void {
        this.items.push(item);
    }

    public getIterator(): IIterator<string> {
        return new MakarIterator(this);
    }

    public getReverseIterator(): IIterator<string> {
        return new MakarIterator(this, true);
    }
}