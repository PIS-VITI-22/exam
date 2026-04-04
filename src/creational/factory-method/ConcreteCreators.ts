import { Creator } from "./Creator.js";
import { ConcreteProductA, ConcreteProductB } from "./ConcreteProducts.js";
import { Product } from "./Product.js";

export class ConcreteCreatorA extends Creator {
  public factoryMethod(): Product {
    return new ConcreteProductA();
  }
}

export class ConcreteCreatorB extends Creator {
  public factoryMethod(): Product {
    return new ConcreteProductB();
  }
}
