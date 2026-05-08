export interface Document {
  readonly title: string;

  open(): string;
  save(): string;
}

export class PdfDocument implements Document {
  public constructor(public readonly title: string) {}

  public open(): string {
    return `Opening PDF document: ${this.title}`;
  }

  public save(): string {
    return `Saving PDF document: ${this.title}`;
  }
}

export class WordDocument implements Document {
  public constructor(public readonly title: string) {}

  public open(): string {
    return `Opening Word document: ${this.title}`;
  }

  public save(): string {
    return `Saving Word document: ${this.title}`;
  }
}

export class SpreadsheetDocument implements Document {
  public constructor(public readonly title: string) {}

  public open(): string {
    return `Opening spreadsheet document: ${this.title}`;
  }

  public save(): string {
    return `Saving spreadsheet document: ${this.title}`;
  }
}

