import { BaseState } from "./State";

export class DraftState extends BaseState {
    public render(): void {
        console.log("[Draft]: Rendering document for editing.");
    }

    public publish(): void {
        console.log("[Draft]: Moving to Moderation...");
        this.context.transitionTo(new ModerationState());
    }
}

export class ModerationState extends BaseState {
    public render(): void {
        console.log("[Moderation]: Rendering for reviewer.");
    }

    public publish(): void {
        console.log("[Moderation]: Review passed. Publishing...");
        this.context.transitionTo(new PublishedState());
    }
}

export class PublishedState extends BaseState {
    public render(): void {
        console.log("[Published]: Rendering for public access.");
    }

    public publish(): void {
        console.log("[Published]: Document is already public.");
    }
}