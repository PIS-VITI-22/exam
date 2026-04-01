export interface IIterator<T> {
    current(): T | null;
    next(): T | null;
    key(): number;
    valid(): boolean;
    rewind(): void;
}
export interface IAggregator {
    getIterator(): IIterator<string>;
}
//# sourceMappingURL=index.d.ts.map