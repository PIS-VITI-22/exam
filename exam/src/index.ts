// Main entry point to demonstrate ISP
console.log("=== Interface Segregation Principle Demonstration ===\n");

// Antipattern
console.log("--- Antipattern (Violating ISP) ---");
import { OldPrinter } from './ISP/antipattern/machine';
import { Printer, Scanner, FaxMachine, MultiFunctionPrinter, printDocument, scanDocument, faxDocument } from './ISP/refactored/machine';

try {
  const printer = new OldPrinter();
  printer.print("Test Document");
  // Uncommenting these would throw errors:
  // printer.scan("Test Document");
  // printer.fax("Test Document");
} catch (error) {
  console.error("Error in antipattern:", (error as Error).message);
}

console.log("\n--- Refactored (Following ISP) ---");

const printer = new Printer();
const scanner = new Scanner();
const faxMachine = new FaxMachine();
const multiPrinter = new MultiFunctionPrinter();

printDocument(printer, "Document 1");
printDocument(multiPrinter, "Document 2");

console.log(scanDocument(scanner, "Document 3"));
console.log(scanDocument(multiPrinter, "Document 4"));

faxDocument(faxMachine, "Document 5");
faxDocument(multiPrinter, "Document 6");

console.log("\n=== Benefits of ISP ===");
console.log("- Classes implement only methods they need");
console.log("- No forced dependencies on unused methods");
console.log("- Easier to maintain and extend");
console.log("- Better separation of concerns");