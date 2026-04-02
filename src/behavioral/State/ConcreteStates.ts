import { State, Context } from './State';

export class ConcreteStateA implements State {
  readonly name = 'ConcreteStateA';

  handle(context: Context): void {
    console.log('ConcreteStateA: handling request. Switching to ConcreteStateB.');
    context.setState(new ConcreteStateB());
  }
}

export class ConcreteStateB implements State {
  readonly name = 'ConcreteStateB';

  handle(context: Context): void {
    console.log('ConcreteStateB: handling request. Switching to ConcreteStateA.');
    context.setState(new ConcreteStateA());
  }
}
