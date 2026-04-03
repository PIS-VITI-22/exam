import { State, TrafficLightContext } from './State';

export class TrafficLight implements TrafficLightContext {
  private currentState: State;

  constructor(initialState: State) {
    this.currentState = initialState;
  }

  public setState(state: State): void {
    this.currentState = state;
  }

  public getStateName(): string {
    return this.currentState.constructor.name;
  }

  public request(): void {
    this.currentState.handle(this);
  }
}
