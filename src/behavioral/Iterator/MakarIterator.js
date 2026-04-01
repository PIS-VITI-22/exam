"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MakarIterator = void 0;
const index_1 = require("./index");
const WordCollaction_1 = require("./WordCollaction");
class MakarIterator {
    collection;
    position = 0;
    reverse = false;
    constructor(collection, reverse = false) {
        this.collection = collection;
        this.reverse = reverse;
        if (reverse) {
            this.position = collection.getCount() - 1;
        }
    }
    rewind() {
        this.position = this.reverse ? this.collection.getCount() - 1 : 0;
    }
    current() {
        return this.collection.getItems()[this.position];
    }
    key() {
        return this.position;
    }
    next() {
        const item = this.collection.getItems()[this.position];
        this.position += this.reverse ? -1 : 1;
        return item;
    }
    valid() {
        if (this.reverse) {
            return this.position >= 0;
        }
        return this.position < this.collection.getCount();
    }
}
exports.MakarIterator = MakarIterator;
//# sourceMappingURL=MakarIterator.js.map