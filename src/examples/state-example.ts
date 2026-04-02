import { Context } from '../behavioral/State/State';
import { ConcreteStateA } from '../behavioral/State/ConcreteStates';

const context = new Context(new ConcreteStateA());

console.log('Initial state:', context.getStateName());
context.request();
console.log('After 1st request:', context.getStateName());
context.request();
console.log('After 2nd request:', context.getStateName());
context.request();
console.log('After 3rd request:', context.getStateName());
