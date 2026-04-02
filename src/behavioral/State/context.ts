import type { State } from './state';

export class Context {
  private state: State;

  constructor(state: State) {
    this.state = state;
  }

  setState(state: State) {
    this.state = state;
  }

  request() {
    console.log(`Context: current state -> ${this.state.name()}`);
    this.state.handle(this);
  }

  getStateName() {
    return this.state.name();
  }
}

export default Context;
