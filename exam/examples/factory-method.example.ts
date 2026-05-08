import {
  DocumentCreator,
  PdfDocumentCreator,
  SpreadsheetDocumentCreator,
  WordDocumentCreator
} from "../src/creational/factory-method";

function runCreator(creator: DocumentCreator, title: string): void {
  const result = creator.processDocument(title);

  console.log(result.join("\n"));
  console.log("");
}

runCreator(new PdfDocumentCreator(), "Exam report");
runCreator(new WordDocumentCreator(), "Course paper");
runCreator(new SpreadsheetDocumentCreator(), "Students marks");

