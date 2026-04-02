// Refactored: Following Interface Segregation Principle
// Split large interface into smaller, specific interfaces

export interface IPrinter {
  print(document: string): void;
}

export interface IScanner {
  scan(document: string): string;
}

export interface IFax {
  fax(document: string): void;
}

// Classes implement only the interfaces they need
export class Printer implements IPrinter {
  print(document: string): void {
    console.log(`Printing: ${document}`);
  }
}

export class Scanner implements IScanner {
  scan(document: string): string {
    return `Scanned: ${document}`;
  }
}

export class FaxMachine implements IFax {
  fax(document: string): void {
    console.log(`Faxing: ${document}`);
  }
}

// Multi-function device can implement multiple interfaces
export class MultiFunctionPrinter implements IPrinter, IScanner, IFax {
  print(document: string): void {
    console.log(`Printing: ${document}`);
  }

  scan(document: string): string {
    return `Scanned: ${document}`;
  }

  fax(document: string): void {
    console.log(`Faxing: ${document}`);
  }
}

// Usage - clients depend only on interfaces they use
export function printDocument(printer: IPrinter, document: string): void {
  printer.print(document);
}

export function scanDocument(scanner: IScanner, document: string): string {
  return scanner.scan(document);
}

export function faxDocument(fax: IFax, document: string): void {
  fax.fax(document);
}