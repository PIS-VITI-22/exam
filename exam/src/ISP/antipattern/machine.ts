// Antipattern: Violating Interface Segregation Principle
// A large interface forces classes to implement methods they don't need

interface IMachine {
  print(document: string): void;
  scan(document: string): string;
  fax(document: string): void;
}

export class OldPrinter implements IMachine {
  print(document: string): void {
    console.log(`Printing: ${document}`);
  }

  scan(document: string): string {
    throw new Error("Scan not supported");
  }

  fax(document: string): void {
    throw new Error("Fax not supported");
  }
}

export class OldScanner implements IMachine {
  print(document: string): void {
    throw new Error("Print not supported");
  }

  scan(document: string): string {
    return `Scanned: ${document}`;
  }

  fax(document: string): void {
    throw new Error("Fax not supported");
  }
}