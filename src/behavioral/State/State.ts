import { DocumentContext } from "./DocumentContext";

export interface State {
    render(): void;
    publish(): void;
    setContext(context: DocumentContext): void;
}

export abstract class BaseState implements State {
    protected context!: DocumentContext;

    public setContext(context: DocumentContext): void {
        this.context = context;
    }

    abstract render(): void;
    abstract publish(): void;
}