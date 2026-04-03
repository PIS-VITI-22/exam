import { AreaCalculator } from './AreaCalculator';
import { Circle }         from './Circle';
import { Rectangle }      from './Rectangle';
import { Triangle }       from './Triangle';

console.log('\n✅ РЕФАКТОРИНГ — дотримання OCP\n');

const calculator = new AreaCalculator();

const shapes = [
  new Circle(5),
  new Rectangle(4, 6),
  new Triangle(3, 8),
  // ✅ Щоб додати нову фігуру — просто створюємо новий клас
  // і НЕ торкаємось AreaCalculator
];

calculator.printAll(shapes);