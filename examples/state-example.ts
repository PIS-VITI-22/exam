import { DocumentContext } from "../src/behavioral/State/DocumentContext";
import { DraftState } from "../src/behavioral/State/ConcreteStates";

console.log("--- Starting State Pattern Demo ---");

const myDoc = new DocumentContext(new DraftState());

// Стан 1: Draft
myDoc.render();
myDoc.publish();

// Стан 2: Moderation
myDoc.render();
myDoc.publish();

// Стан 3: Published
myDoc.render();
myDoc.publish();

console.log("--- Demo Finished ---");