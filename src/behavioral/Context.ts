import { State } from './State';

/**
 * Context
 * Defines the interface of interest to clients.
 * Maintains a reference to an instance of a State subclass,
 * which represents the current state of the Context.
 */
export class Context {
  private state: State;

  constructor(initialState: State) {
    this.transitionTo(initialState);
  }

  /**
   * Allows changing the State object at runtime.
   */
  public transitionTo(state: State): void {
    console.log(`Context: Transition to ${state.toString()}`);
    this.state = state;
  }

  /**
   * Delegates part of its behavior to the current State object.
   */
  public request(): void {
    this.state.handle(this);
  }

  public getState(): State {
    return this.state;
  }
}
