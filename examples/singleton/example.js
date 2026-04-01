const path = require('path');
const Singleton = require(path.join('..', '..', 'src', 'creational', 'singleton', 'singleton.js'));

const a = Singleton.getInstance();
const b = Singleton.getInstance();

console.log('a === b?', a === b);
console.log('a.increment():', a.increment());
console.log('b.increment():', b.increment());
console.log('final count from a:', a.getCount());
console.log('final count from b:', b.getCount());
