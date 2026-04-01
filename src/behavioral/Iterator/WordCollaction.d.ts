import { IAggregator, IIterator } from "./index";
export declare class WordsCollection implements IAggregator {
    private items;
    constructor(items?: string[]);
    getItems(): string[];
    getCount(): number;
    addItem(item: string): void;
    getIterator(): IIterator<string>;
    getReverseIterator(): IIterator<string>;
}
//# sourceMappingURL=WordCollaction.d.ts.map