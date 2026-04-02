# Interface Segregation Principle (ISP) Demonstration

This project demonstrates the Interface Segregation Principle from SOLID principles using TypeScript.

## What is ISP?
The Interface Segregation Principle states that clients should not be forced to depend upon interfaces that they do not use. Instead of one large interface, multiple smaller and specific interfaces are preferred.

## Antipattern
The antipattern folder contains an example of violating ISP by using a large `IMachine` interface that forces classes to implement methods they don't need, leading to unnecessary dependencies and potential runtime errors.

## Refactored
The refactored folder contains the corrected implementation using smaller, specific interfaces (`IPrinter`, `IScanner`, `IFax`) that adhere to ISP, allowing classes to implement only what they need.

## How to run
1. Install dependencies: `npm install`
2. Build: `npm run build`
3. Run: `npm start`