import { Context } from './context';
import { State } from './state';

export class ConcreteStateB implements State {
  name() {
    return 'ConcreteStateB';
  }

  handle(context: Context): void {
    console.log('ConcreteStateB: handling request — switching to ConcreteStateA');
    // require dynamically to avoid circular import issues
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { ConcreteStateA } = require('./concreteStateA');
    context.setState(new ConcreteStateA());
  }
}

export default ConcreteStateB;
