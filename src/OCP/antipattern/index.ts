// коли створюжмо фігупу треба змінювати вже існуючий клас AreaCalculator

class Shape {
  type: string;
  radius?: number;
  width?: number;
  height?: number;
  base?: number;

  constructor(type: string) {
    this.type = type;
  }
}

class AreaCalculator {
  calculate(shape: Shape): number {
    //кожного разу додаємо новий if — клас не закритий для змін
    if (shape.type === 'circle') {
      return Math.PI * (shape.radius! ** 2);
    } else if (shape.type === 'rectangle') {
      return shape.width! * shape.height!;
    } else if (shape.type === 'triangle') {
      return 0.5 * shape.base! * shape.height!;
    }
    // якщо додати наприклад oktagon — треба знову лізти в цей клас
    return 0;
  }
}

// Демо
const calculator = new AreaCalculator();

const circle = new Shape('circle');
circle.radius = 5;

const rectangle = new Shape('rectangle');
rectangle.width = 4;
rectangle.height = 6;

const triangle = new Shape('triangle');
triangle.base = 3;
triangle.height = 8;

console.log('\n АНТИПАТЕРН — порушення OCP\n');
console.log(`Коло:        ${calculator.calculate(circle).toFixed(2)}`);
console.log(`Прямокутник: ${calculator.calculate(rectangle).toFixed(2)}`);
console.log(`Трикутник:   ${calculator.calculate(triangle).toFixed(2)}`);