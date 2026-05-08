import { State } from "./State";
import { Context } from "./Context";
import { ConcreteStateA } from "./ConcreteStateA";

export class ConcreteStateB implements State {
  handle(context: Context): void {
    console.log("State B: обробка запиту → повернення у State A");
    context.setState(new ConcreteStateA());
  }
}