import { Adaptee, Adapter } from '../src/structural/adapter/adapter';

const adaptee = new Adaptee();
const adapter = new Adapter(adaptee);

console.log('--- Client Execution ---');
console.log(adapter.request());
