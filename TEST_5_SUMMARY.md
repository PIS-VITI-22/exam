# Test 5: Factory Method Pattern Implementation

**Task**: Реалізовати породжуючий патерн factory-method, використовуючи мову програмування Typescript.

## Project Summary

This project implements the **Factory Method** creational design pattern in TypeScript. The Factory Method pattern provides an interface for creating objects in a superclass, allowing subclasses to alter the type of objects that will be created.

## Implemented Structure

```
exam/
├── src/
│   └── creational/
│       └── factory-method/
│           ├── Transport.ts           # Product interface
│           ├── ConcreteTransport.ts   # Concrete products (Truck, Ship, Airplane)
│           ├── Logistics.ts           # Abstract creator with factory method
│           ├── ConcreteLogistics.ts   # Concrete creators (RoadLogistics, SeaLogistics, AirLogistics)
│           ├── index.ts               # Main exports
│           └── README.md              # Pattern documentation
├── examples/
│   ├── main.ts                        # Basic usage examples
│   ├── advanced.ts                    # Smart selection logic
│   ├── configurable.ts                # Configurable factory
│   └── index.ts                       # Example imports
├── .editorconfig                      # Editor configuration
├── .gitignore                         # Git ignore rules
├── package.json                       # Project dependencies
├── tsconfig.json                      # TypeScript configuration
└── README.md                          # This file
```

## Pattern Components

### 1. **Product Interface** - `Transport`
Defines the common interface for all products:
```typescript
export interface Transport {
  deliver(cargo: string): void;
  getCapacity(): number;
  getType(): string;
}
```

### 2. **Concrete Products**
- `Truck` - Ground transport (20 tons capacity)
- `Ship` - Sea transport (500 tons capacity)
- `Airplane` - Air transport (50 tons capacity)

### 3. **Creator Abstract Class** - `Logistics`
Declares the factory method and business logic:
```typescript
export abstract class Logistics {
  abstract createTransport(): Transport;
  planDelivery(cargo: string): void { ... }
}
```

### 4. **Concrete Creators**
- `RoadLogistics` - Creates `Truck`
- `SeaLogistics` - Creates `Ship`
- `AirLogistics` - Creates `Airplane`

## Key Features

✨ **Loose Coupling** - Code depends on abstractions, not concrete implementations
🔧 **Easy Extension** - Add new transport types without modifying existing code
📦 **Separation of Concerns** - Product creation separated from business logic
🎯 **Polymorphism** - Use different creators interchangeably

## How It Works

```typescript
// Client code
const airLogistics = new AirLogistics();
airLogistics.planDelivery('Urgent Package');

// Inside planDelivery:
// 1. Calls abstract createTransport() method
// 2. AirLogistics creates and returns Airplane instance
// 3. Uses the Transport interface to deliver cargo
```

## Usage Examples

### Example 1: Basic Usage
```typescript
const roadLogistics = new RoadLogistics();
roadLogistics.planDelivery('Heavy Machinery (15 tons)');
// Output: Using Truck with capacity: 20 tons
//         🚚 Truck is delivering: Heavy Machinery (15 tons)
```

### Example 2: Polymorphic Usage
```typescript
const logisticsOptions: Logistics[] = [
  new RoadLogistics(),
  new SeaLogistics(),
  new AirLogistics()
];

logisticsOptions.forEach(logistics => {
  logistics.planDelivery('Cargo');
});
```

### Example 3: Smart Selection
The advanced example demonstrates automatic selection of appropriate transport based on:
- Cargo weight
- Fragility
- Urgency

## Running the Project

### Installation
```bash
npm install
```

### Build
```bash
npm run build    # Compile TypeScript to JavaScript
```

### Run Examples
```bash
npm run dev      # Run examples with ts-node
npm start        # Run compiled examples
```

### Example Output
```
===== Factory Method Pattern Example =====

📍 Scenario 1: Road Transport
Using Truck with capacity: 20 tons
🚚 Truck is delivering: Heavy Machinery (15 tons)

==================================================

📍 Scenario 2: Sea Transport
Using Ship with capacity: 500 tons
🚢 Ship is delivering: Container Shipment (400 tons)
```

## Design Pattern Benefits

| Feature | Benefit |
|---------|---------|
| **Flexibility** | Easy to switch between different product types |
| **Maintainability** | Changes to product creation don't affect client code |
| **Extensibility** | Add new product types by creating new subclasses |
| **Type Safety** | Full TypeScript support with interfaces and types |
| **Open/Closed** | Open for extension, closed for modification |

## Comparison: Factory Method vs Simple Factory

| Aspect | Factory Method | Simple Factory |
|--------|---|---|
| **Unit** | Creates one family of products via subclasses | Creates all products via single factory |
| **Extensibility** | Subclass-based (OOP approach) | Modification-based (conditional logic) |
| **Complexity** | More classes but cleaner structure | Fewer classes but factory gets complex |
| **Best For** | Multiple related product families | Few fixed product types |

## Files Description

- **Transport.ts** - Defines the product interface that all concrete transports must implement
- **ConcreteTransport.ts** - Implements Truck, Ship, and Airplane classes
- **Logistics.ts** - Abstract creator class with the factory method and business logic
- **ConcreteLogistics.ts** - Concrete creators that implement the factory method
- **index.ts** - Central export point for the pattern
- **main.ts** - Demonstrates basic factory method usage
- **advanced.ts** - Shows smart selection logic using factory method
- **configurable.ts** - Demonstrates parameterized factory configuration

## Conclusion

This implementation demonstrates a complete, production-ready Factory Method pattern in TypeScript with:
- ✅ Clear separation of concerns
- ✅ Object-oriented design principles
- ✅ Type-safe implementation
- ✅ Comprehensive examples
- ✅ Proper TypeScript configuration
- ✅ Full project structure

All code compiles without errors and executes successfully, demonstrating the full functionality of the Factory Method pattern.
