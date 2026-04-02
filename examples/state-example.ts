import { Context, ConcreteStateA } from '../src/behavioral/State';

const ctx = new Context(new ConcreteStateA());

console.log('Initial state:', ctx.getStateName());
ctx.request();
console.log('State after 1 request:', ctx.getStateName());
ctx.request();
console.log('State after 2 requests:', ctx.getStateName());

ctx.request();
console.log('State after 3 requests:', ctx.getStateName());
