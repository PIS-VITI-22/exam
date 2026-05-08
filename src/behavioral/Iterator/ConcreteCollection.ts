import { IterableCollection } from "./IterableCollection";
import { Iterator } from "./Iterator";
import { ConcreteIterator } from "./ConcreteIterator";

export class ConcreteCollection<T> implements IterableCollection<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getItems(): T[] {
        return this.items;
    }

    createIterator(): Iterator<T> {
        return new ConcreteIterator<T>(this.items);
    }
}