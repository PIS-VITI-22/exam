import { Shape } from './Shape';

export class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}

  area(): number {
    return this.width * this.height;
  }

  describe(): string {
    return `▭  Прямокутник (${this.width} x ${this.height})`;
  }
}