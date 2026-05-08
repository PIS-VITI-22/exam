import { Iterator } from "./Iterator";

export class ConcreteIterator<T> implements Iterator<T> {
    private position: number = 0;

    constructor(private collection: T[]) {}

    current(): T | null {
        return this.collection[this.position] ?? null;
    }

    next(): T | null {
        if (this.hasNext()) {
            this.position++;
            return this.current();
        }
        return null;
    }

    hasNext(): boolean {
        return this.position < this.collection.length - 1;
    }

    reset(): void {
        this.position = 0;
    }
}