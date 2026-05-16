import { ICommand } from './ICommand';

export class EditorInvoker {
  private history: ICommand[] = [];

  run(cmd: ICommand): void {
    cmd.execute();
    this.history.push(cmd);
  }

  undo(): void {
    const last = this.history.pop();
    if (last) last.undo();
  }
}
