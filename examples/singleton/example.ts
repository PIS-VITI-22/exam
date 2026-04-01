import Singleton from '../../src/creational/singleton/singleton';

const a = Singleton.getInstance();
const b = Singleton.getInstance();

console.log('a === b?', a === b);
console.log('a.increment():', a.increment());
console.log('b.increment():', b.increment());
console.log('final count from a:', a.getCount());
console.log('final count from b:', b.getCount());
