import { State } from "./State";

export class DocumentContext {
    private state!: State;

    constructor(state: State) {
        this.transitionTo(state);
    }

    public transitionTo(state: State): void {
        this.state = state;
        this.state.setContext(this);
    }

    public render(): void {
        this.state.render();
    }

    public publish(): void {
        this.state.publish();
    }
}