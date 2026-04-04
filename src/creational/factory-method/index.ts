import { Creator } from "./Creator.js";
import { ConcreteCreatorA, ConcreteCreatorB } from "./ConcreteCreators.js";

function clientCode(creator: Creator): void {
  console.log("Client: I am not aware of the concrete creator.");
  console.log(creator.someOperation());
}

console.log("App: Launched with ConcreteCreatorA.");
clientCode(new ConcreteCreatorA());

console.log("\nApp: Launched with ConcreteCreatorB.");
clientCode(new ConcreteCreatorB());
