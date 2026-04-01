"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WordsCollection = void 0;
const index_1 = require("./index");
const MakarIterator_1 = require("./MakarIterator");
class WordsCollection {
    items = [];
    constructor(items = []) {
        this.items = items;
    }
    getItems() {
        return this.items;
    }
    getCount() {
        return this.items.length;
    }
    addItem(item) {
        this.items.push(item);
    }
    getIterator() {
        return new MakarIterator_1.MakarIterator(this);
    }
    getReverseIterator() {
        return new MakarIterator_1.MakarIterator(this, true);
    }
}
exports.WordsCollection = WordsCollection;
//# sourceMappingURL=WordCollaction.js.map