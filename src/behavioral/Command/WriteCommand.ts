import { ICommand } from './ICommand';
import { TextEditor } from './TextEditor';

export class WriteCommand implements ICommand {
  constructor(private editor: TextEditor, private text: string) {}

  execute(): void {
    this.editor.write(this.text);
  }

  undo(): void {
    this.editor.deleteLast(this.text.length);
  }
}
