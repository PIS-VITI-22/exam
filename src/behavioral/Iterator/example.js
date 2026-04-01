"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const WordCollaction_1 = require("./WordCollaction");
const collection = new WordCollaction_1.WordsCollection();
collection.addItem('Танк T-72');
collection.addItem('БТР-4');
collection.addItem('САУ Богдана');
const iterator = collection.getIterator();
console.log('Прямий обхід:');
while (iterator.valid()) {
    console.log(iterator.next());
}
console.log('---');
const reverseIterator = collection.getReverseIterator();
console.log('Зворотний обхід:');
while (reverseIterator.valid()) {
    console.log(reverseIterator.next());
}
//# sourceMappingURL=example.js.map