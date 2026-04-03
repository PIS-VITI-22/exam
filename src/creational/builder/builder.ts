class Computer {
    public parts: string[] = [];
    public listParts(): void {
        console.log(`Складові комп'ютера: ${this.parts.join(', ')}`);
    }
}

interface Builder {
    produceCPU(): void;
    produceGPU(): void;
    produceRAM(): void;
    produceStorage(): void;
}

export class ComputerBuilder implements Builder {
    private product: Computer;
    constructor() { this.reset(); }
    public reset(): void { this.product = new Computer(); }
    public produceCPU(): void { this.product.parts.push('Intel i9 Processor'); }
    public produceGPU(): void { this.product.parts.push('NVIDIA RTX 4090'); }
    public produceRAM(): void { this.product.parts.push('64GB DDR5 RAM'); }
    public produceStorage(): void { this.product.parts.push('2TB NVMe SSD'); }
    public getProduct(): Computer {
        const result = this.product;
        this.reset();
        return result;
    }
}

export class Director {
    private builder: Builder;
    public setBuilder(builder: Builder): void { this.builder = builder; }
    public buildOfficePC(): void {
        this.builder.produceCPU();
        this.builder.produceRAM();
    }
    public buildGamingPC(): void {
        this.builder.produceCPU();
        this.builder.produceGPU();
        this.builder.produceRAM();
        this.builder.produceStorage();
    }
}
