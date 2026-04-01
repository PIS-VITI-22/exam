import { IIterator } from "./index";
import { WordsCollection } from "./WordCollaction";
export declare class MakarIterator implements IIterator<string> {
    private collection;
    private position;
    private reverse;
    constructor(collection: WordsCollection, reverse?: boolean);
    rewind(): void;
    current(): string;
    key(): number;
    next(): string | null;
    valid(): boolean;
}
//# sourceMappingURL=MakarIterator.d.ts.map