export class Singleton {
  private static instance: Singleton | null = null;
  private counter = 0;

  private constructor() {}

  static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }

  increment(): number {
    this.counter += 1;
    return this.counter;
  }

  getCount(): number {
    return this.counter;
  }
}

export default Singleton;
