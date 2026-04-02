    // Structural Facade pattern implementation in TypeScript

    // Subsystem A
    class SubsystemA {
        public operationA1(): string {
            return 'SubsystemA: Operation A1';
        }

        public operationA2(): string {
            return 'SubsystemA: Operation A2';
        }
    }

    // Subsystem B
    class SubsystemB {
        public operationB1(): string {
            return 'SubsystemB: Operation B1';
        }

        public operationB2(): string {
            return 'SubsystemB: Operation B2';
        }
    }

    // Facade
    export class Facade {
        private subsystemA: SubsystemA;
        private subsystemB: SubsystemB;

        constructor(subsystemA?: SubsystemA, subsystemB?: SubsystemB) {
            this.subsystemA = subsystemA || new SubsystemA();
            this.subsystemB = subsystemB || new SubsystemB();
        }

        public doFullWork(): string {
            const results: string[] = [];

            results.push('Facade initializes subsystems:');
            results.push(this.subsystemA.operationA1());
            results.push(this.subsystemA.operationA2());
            results.push(this.subsystemB.operationB1());
            results.push(this.subsystemB.operationB2());
            results.push('Facade: Full work completed.');

            return results.join('\n');
        }
    }

    // Client code example
    export function clientCode(): void {
        const facade = new Facade();
        console.log(facade.doFullWork());
    }
