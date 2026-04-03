import { Shape } from './Shape';

export class Triangle implements Shape {
  constructor(private base: number, private height: number) {}

  area(): number {
    return 0.5 * this.base * this.height;
  }

  describe(): string {
    return `🔺 Трикутник (основа: ${this.base}, висота: ${this.height})`;
  }
}