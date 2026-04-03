import { Shape } from './Shape';

// ✅ Цей клас НІКОЛИ не змінюється — лише розширюється новими фігурами
export class AreaCalculator {
  calculate(shape: Shape): number {
    return shape.area();
  }

  printAll(shapes: Shape[]): void {
    shapes.forEach(shape => {
      console.log(`${shape.describe()} = ${this.calculate(shape).toFixed(2)} од²`);
    });
  }
}