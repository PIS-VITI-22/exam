import {
  Document,
  PdfDocument,
  SpreadsheetDocument,
  WordDocument
} from "./document";

export abstract class DocumentCreator {
  public abstract createDocument(title: string): Document;

  public processDocument(title: string): string[] {
    const document = this.createDocument(title);

    return [
      document.open(),
      `Processing document content: ${document.title}`,
      document.save()
    ];
  }
}

export class PdfDocumentCreator extends DocumentCreator {
  public createDocument(title: string): Document {
    return new PdfDocument(title);
  }
}

export class WordDocumentCreator extends DocumentCreator {
  public createDocument(title: string): Document {
    return new WordDocument(title);
  }
}

export class SpreadsheetDocumentCreator extends DocumentCreator {
  public createDocument(title: string): Document {
    return new SpreadsheetDocument(title);
  }
}

