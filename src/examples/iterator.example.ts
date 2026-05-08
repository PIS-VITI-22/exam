import { ConcreteCollection } from "../behavioral/Iterator/ConcreteCollection";

const collection = new ConcreteCollection<string>();

collection.add("Apple");
collection.add("Banana");
collection.add("Orange");

const iterator = collection.createIterator();

console.log("Current:", iterator.current());

while (iterator.hasNext()) {
    console.log("Next:", iterator.next());
}

iterator.reset();
console.log("After reset:", iterator.current());
