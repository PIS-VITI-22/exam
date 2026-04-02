import { CPU } from './cpu';
import { Memory } from './memory';
import { HardDrive } from './HardDrive';

export class ComputerFacade {
    private cpu: CPU;
    private memory: Memory;
    private hardDrive: HardDrive;

    constructor() {
        this.cpu = new CPU();
        this.memory = new Memory();
        this.hardDrive = new HardDrive();
    }

    startComputer(): void {
        console.log("Фасад: Починаю запуск комп'ютера...");
        this.cpu.freeze();
        this.hardDrive.read();
        this.memory.load();
        this.cpu.execute();
        console.log("Фасад: Комп'ютер успішно запущено!\n");
    }
}