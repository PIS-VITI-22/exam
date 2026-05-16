import { ICommand } from './ICommand';
import { TextEditor } from './TextEditor';

export class DeleteCommand implements ICommand {
  private saved = '';

  constructor(private editor: TextEditor, private count: number) {}

  execute(): void {
    this.saved = this.editor.getContent().slice(-this.count);
    this.editor.deleteLast(this.count);
  }

  undo(): void {
    this.editor.write(this.saved);
  }
}
