import { Command } from "./Command";

export class RemoteControl {
    private command!: Command;

    setCommand(command: Command) {
        this.command = command;
    }

    pressButton() {
        this.command.execute();
    }
}