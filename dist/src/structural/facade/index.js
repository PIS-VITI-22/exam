"use strict";
// Structural Facade pattern implementation in TypeScript
Object.defineProperty(exports, "__esModule", { value: true });
exports.Facade = void 0;
exports.clientCode = clientCode;
// Subsystem A
class SubsystemA {
    operationA1() {
        return 'SubsystemA: Operation A1';
    }
    operationA2() {
        return 'SubsystemA: Operation A2';
    }
}
// Subsystem B
class SubsystemB {
    operationB1() {
        return 'SubsystemB: Operation B1';
    }
    operationB2() {
        return 'SubsystemB: Operation B2';
    }
}
// Facade
class Facade {
    constructor(subsystemA, subsystemB) {
        this.subsystemA = subsystemA || new SubsystemA();
        this.subsystemB = subsystemB || new SubsystemB();
    }
    doFullWork() {
        const results = [];
        results.push('Facade initializes subsystems:');
        results.push(this.subsystemA.operationA1());
        results.push(this.subsystemA.operationA2());
        results.push(this.subsystemB.operationB1());
        results.push(this.subsystemB.operationB2());
        results.push('Facade: Full work completed.');
        return results.join('\n');
    }
}
exports.Facade = Facade;
// Client code example
function clientCode() {
    const facade = new Facade();
    console.log(facade.doFullWork());
}
