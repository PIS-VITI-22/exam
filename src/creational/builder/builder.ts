export class Computer {
  public cpu?: string;
  public ram?: string;
  public storage?: string;
  public gpu?: string;
  public os?: string;

  public showConfiguration(): void {
    console.log("Computer configuration:");
    console.log(`CPU: ${this.cpu}`);
    console.log(`RAM: ${this.ram}`);
    console.log(`Storage: ${this.storage}`);
    console.log(`GPU: ${this.gpu}`);
    console.log(`OS: ${this.os}`);
  }
}

export interface ComputerBuilder {
  setCPU(cpu: string): this;
  setRAM(ram: string): this;
  setStorage(storage: string): this;
  setGPU(gpu: string): this;
  setOS(os: string): this;
  build(): Computer;
}

export class GamingComputerBuilder implements ComputerBuilder {
  private computer: Computer;

  constructor() {
    this.computer = new Computer();
  }

  public setCPU(cpu: string): this {
    this.computer.cpu = cpu;
    return this;
  }

  public setRAM(ram: string): this {
    this.computer.ram = ram;
    return this;
  }

  public setStorage(storage: string): this {
    this.computer.storage = storage;
    return this;
  }

  public setGPU(gpu: string): this {
    this.computer.gpu = gpu;
    return this;
  }

  public setOS(os: string): this {
    this.computer.os = os;
    return this;
  }

  public build(): Computer {
    return this.computer;
  }
}

export class ComputerDirector {
  public static createGamingComputer(builder: ComputerBuilder): Computer {
    return builder
      .setCPU("Intel Core i9")
      .setRAM("32 GB DDR5")
      .setStorage("1 TB SSD")
      .setGPU("NVIDIA RTX 4080")
      .setOS("Windows 11")
      .build();
  }
}