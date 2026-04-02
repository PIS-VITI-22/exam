// Example usage of Factory Method pattern
import { Dialog, OSType, getDialogByOS } from "../src/creational/factory-method/factory-method";

function clientCode(dialog: Dialog) {
    dialog.renderDialog();
}

// Example: create dialog for Windows
const windowsDialog = getDialogByOS(OSType.Windows);
clientCode(windowsDialog);

// Example: create dialog for MacOS
const macDialog = getDialogByOS(OSType.MacOS);
clientCode(macDialog);
