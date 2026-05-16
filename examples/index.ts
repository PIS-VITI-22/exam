import { TextEditor } from '../src/behavioral/Command/TextEditor';
import { WriteCommand } from '../src/behavioral/Command/WriteCommand';
import { DeleteCommand } from '../src/behavioral/Command/DeleteCommand';
import { EditorInvoker } from '../src/behavioral/Command/EditorInvoker';

const editor = new TextEditor();
const invoker = new EditorInvoker();

invoker.run(new WriteCommand(editor, 'Hello'));
invoker.run(new WriteCommand(editor, ' World'));
console.log(editor.getContent()); // Hello World

invoker.run(new DeleteCommand(editor, 6));
console.log(editor.getContent()); // Hello

invoker.undo(); // повернути " World"
console.log(editor.getContent()); // Hello World

invoker.undo(); // скасувати DeleteCommand
console.log(editor.getContent()); // Hello
