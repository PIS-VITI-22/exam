import { State } from './State';
import { Context } from './Context';

/**
 * ConcreteStateA
 * Implements a behavior associated with a state of the Context.
 */
export class ConcreteStateA implements State {
  public handle(context: Context): void {
    console.log('ConcreteStateA handles request.');
    console.log('ConcreteStateA: Switching context to ConcreteStateB.');
    context.transitionTo(new ConcreteStateB());
  }

  public toString(): string {
    return 'ConcreteStateA';
  }
}

/**
 * ConcreteStateB
 * Implements a behavior associated with a state of the Context.
 */
export class ConcreteStateB implements State {
  public handle(context: Context): void {
    console.log('ConcreteStateB handles request.');
    console.log('ConcreteStateB: Switching context to ConcreteStateA.');
    context.transitionTo(new ConcreteStateA());
  }

  public toString(): string {
    return 'ConcreteStateB';
  }
}
