// Factory Method Pattern Implementation in TypeScript

/**
 * Product interface
 */
export interface Button {
    render(): void;
    onClick(): void;
}

/**
 * Concrete Product: WindowsButton
 * ssss
 */
export class WindowsButton implements Button {
    render(): void {
        console.log('Rendering Windows button');
    }
    onClick(): void {
        console.log('Windows button clicked');
    }
}

/**
 * Concrete Product: MacOSButton
 */
export class MacOSButton implements Button {
    render(): void {
        console.log('Rendering MacOS button');
    }
    onClick(): void {
        console.log('MacOS button clicked');
    }
}

/**
 * Creator abstract class
 */
export abstract class Dialog {
    abstract createButton(): Button;
    renderDialog(): void {
        const okButton = this.createButton();
        okButton.render();
        okButton.onClick();
    }
}

/**
 * Concrete Creator: WindowsDialog
 */
export class WindowsDialog extends Dialog {
    createButton(): Button {
        return new WindowsButton();
    }
}

/**
 * Concrete Creator: MacOSDialog
 */
export class MacOSDialog extends Dialog {
    createButton(): Button {
        return new MacOSButton();
    }
}

/**
 * OS Type Enum
 */
export enum OSType {
    Windows,
    MacOS
}

/**
 * Factory function to get dialog by OS
 */
export function getDialogByOS(os: OSType): Dialog {
    if (os === OSType.Windows) {
        return new WindowsDialog();
    } else {
        return new MacOSDialog();
    }
}
