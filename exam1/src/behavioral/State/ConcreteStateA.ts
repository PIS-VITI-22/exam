import { State } from "./State";
import { Context } from "./Context";
import { ConcreteStateB } from "./ConcreteStateB";

export class ConcreteStateA implements State {
  handle(context: Context): void {
    console.log("State A: обробка запиту → перехід у State B");
    context.setState(new ConcreteStateB());
  }
}