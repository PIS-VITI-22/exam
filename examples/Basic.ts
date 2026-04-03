/**
 * Basic Usage Example – State Pattern
 *
 * Shows the canonical Context + ConcreteState interaction
 * from the GoF (Gang of Four) State pattern.
 */

import { Context, ConcreteStateA } from '../src/behavioral/State';

console.log('=== State Pattern – Basic Example ===\n');

// Client creates a Context with an initial state.
const context = new Context(new ConcreteStateA());

console.log('\n--- request #1 ---');
context.request(); // ConcreteStateA → switches to B

console.log('\n--- request #2 ---');
context.request(); // ConcreteStateB → switches to A

console.log('\n--- request #3 ---');
context.request(); // ConcreteStateA → switches to B

console.log(`\nFinal state: ${context.getState().toString()}`);
