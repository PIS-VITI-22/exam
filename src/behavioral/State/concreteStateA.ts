import { Context } from './context';
import { State } from './state';

export class ConcreteStateA implements State {
  name() {
    return 'ConcreteStateA';
  }

  handle(context: Context): void {
    console.log('ConcreteStateA: handling request — switching to ConcreteStateB');
    // require dynamically to avoid circular import issues
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { ConcreteStateB } = require('./concreteStateB');
    context.setState(new ConcreteStateB());
  }
}

export default ConcreteStateA;
