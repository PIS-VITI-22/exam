class Singleton {
  constructor() {
    this.counter = 0;
  }

  static getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }

  increment() {
    this.counter += 1;
    return this.counter;
  }

  getCount() {
    return this.counter;
  }
}

module.exports = Singleton;
