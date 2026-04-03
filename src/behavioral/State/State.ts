export interface State {
  handle(context: TrafficLightContext): void;
}

export interface TrafficLightContext {
  setState(state: State): void;
  getStateName(): string;
}
