export interface State {
  readonly name: string;
  handle(context: Context): void;
}

export class Context {
  private state!: State;

  constructor(initialState?: State) {
    if (initialState) {
      this.setState(initialState);
    }
  }

  setState(state: State): void {
    this.state = state;
    console.log(`Context: state changed to ${this.state.name}`);
  }

  request(): void {
    this.state.handle(this);
  }

  getStateName(): string {
    return this.state?.name ?? 'none';
  }
}
