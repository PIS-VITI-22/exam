// Інтерфейс Ітератора
export interface IIterator<T> {
    current(): T | null;
    next(): T | null;
    key(): number;
    valid(): boolean;
    rewind(): void;
}

// Інтерфейс Колекції (Агрегатора)
export  interface IAggregator {
    getIterator(): IIterator<string>;
}