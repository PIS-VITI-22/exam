# Factory Method Pattern Implementation

## Overview

The Factory Method is a creational design pattern that provides an interface for creating objects in a superclass, but allows subclasses to alter the type of objects that will be created.

## Components

### 1. **Product Interface** (`Transport.ts`)
- Defines the interface for objects created by the factory method
- All concrete products implement this interface

### 2. **Concrete Products** (`ConcreteTransport.ts`)
- `Truck` - Road transport implementation
- `Ship` - Sea transport implementation
- `Airplane` - Air transport implementation

### 3. **Creator Abstract Class** (`Logistics.ts`)
- Declares the abstract factory method `createTransport()`
- Contains business logic that uses the created products
- Subclasses override the factory method

### 4. **Concrete Creators** (`ConcreteLogistics.ts`)
- `RoadLogistics` - Creates Truck instances
- `SeaLogistics` - Creates Ship instances
- `AirLogistics` - Creates Airplane instances

## Benefits

✅ **Loose Coupling** - The code depends on abstractions, not concrete classes
✅ **Easy Extension** - Add new product types without changing existing code
✅ **Single Responsibility** - Creation logic is separated from business logic
✅ **Open/Closed Principle** - Open for extension, closed for modification

## Usage Examples

### Basic Usage
```typescript
import { RoadLogistics, SeaLogistics, AirLogistics } from './src/creational/factory-method';

const roadLogistics = new RoadLogistics();
roadLogistics.planDelivery('Heavy Equipment');

const seaLogistics = new SeaLogistics();
seaLogistics.planDelivery('Container Shipment');

const airLogistics = new AirLogistics();
airLogistics.planDelivery('Urgent Package');
```

### Polymorphic Usage
```typescript
const logistics: Logistics[] = [
  new RoadLogistics(),
  new SeaLogistics(),
  new AirLogistics()
];

const cargos = ['Goods 1', 'Goods 2', 'Goods 3'];

logistics.forEach((logistic, index) => {
  logistic.planDelivery(cargos[index]);
});
```

## Key Advantages over Simple Factory

| Aspect | Factory Method | Simple Factory |
|--------|---|---|
| **Extensibility** | Easy to add new types by creating new subclasses | Requires modification of factory class |
| **Responsibility** | Distributed across subclasses | Centralized in one class |
| **Principle** | Follows Open/Closed Principle | Violates Open/Closed Principle |
| **Use Case** | Multiple related product types | Few, fixed product types |

## Running Examples

```bash
npm install
npm run dev           # Run with ts-node
npm run build         # Compile to JavaScript
npm start             # Run compiled examples
```

## Files Structure

```
src/creational/factory-method/
├── Transport.ts              # Product interface
├── ConcreteTransport.ts      # Concrete products (Truck, Ship, Airplane)
├── Logistics.ts              # Abstract creator
├── ConcreteLogistics.ts      # Concrete creators
└── index.ts                  # Main export

examples/
├── main.ts                   # Basic usage examples
├── advanced.ts               # Smart selection logic
└── configurable.ts           # Configurable factory
```
