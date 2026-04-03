import { Shape } from './Shape';

export class Circle implements Shape {
  constructor(private radius: number) {}

  area(): number {
    return Math.PI * this.radius ** 2;
  }

  describe(): string {
    return `⭕ Коло (радіус: ${this.radius})`;
  }
}