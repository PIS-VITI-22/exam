# Factory Pattern - Test 1

## Опис

Factory Pattern (Патерн Фабрика) - це створювальний (creational) патерн проектування, який надає інтерфейс для створення об'єктів, але дозволяє підкласам вирішувати, які класи інстанціювати.

## Структура проекту

```
src/creational/factory/
├── Vehicle.ts           # Інтерфейс продукту
├── Car.ts               # Конкретний продукт: Автомобіль
├── Bike.ts              # Конкретний продукт: Мотоцикл
├── Boat.ts              # Конкретний продукт: Човен
├── Airplane.ts          # Конкретний продукт: Літак
├── VehicleFactory.ts    # Фабрика для створення транспорту
└── index.ts             # Точка входу з прикладом
```

## Компоненти патерна

### 1. Product Interface (Vehicle.ts)
Визначає контракт, який повинні дотримуватися всі конкретні продукти.

```typescript
export interface Vehicle {
  name: string;
  type: string;
  start(): void;
  stop(): void;
  drive(): void;
}
```

### 2. Concrete Products
Беруть Карп, Bike, Boat, Airplane - конкретні реалізації Vehicle інтерфейсу.

### 3. Factory (VehicleFactory.ts)
Статичний метод `createVehicle()` відповідає за створення об'єктів на основі переданого типу.

```typescript
public static createVehicle(type: VehicleType): Vehicle {
  switch (type.toLowerCase()) {
    case 'car':
      return new Car();
    case 'bike':
      return new Bike();
    case 'boat':
      return new Boat();
    case 'airplane':
      return new Airplane();
    default:
      throw new Error(`Unknown vehicle type: ${type}`);
  }
}
```

## Приклад використання

```typescript
import { VehicleFactory, VehicleType } from './VehicleFactory';

// Створення автомобіля
const car = VehicleFactory.createVehicle('car');
car.start();   // 🚗 Car engine is starting... Vroom!
car.drive();   // 🚗 Car is driving on the road
car.stop();    // 🚗 Car engine is stopping...

// Створення моторолера
const bike = VehicleFactory.createVehicle('bike');
bike.start();  // 🏍️ Bike engine is starting... Vrooom!
bike.drive();  // 🏍️ Bike is racing on the road
bike.stop();   // 🏍️ Bike engine is stopping...
```

## Переваги патерна

✅ **Інкапсуляція** - логіка створення об'єктів приховується від клієнта  
✅ **Гнучкість** - легко додавати нові типи транспорту  
✅ **Централізованість** - вся логіка створення в одному місці  
✅ **Підтримужатть принципи SOLID** - Single Responsibility, Open/Closed  

## Недоліки патерна

⚠️ Може додавати непотрібну складність для простих випадків  
⚠️ Потребує обробки помилок для невідомих типів  

## Коли використовувати

- Коли система повинна бути незалежною від способу створення об'єктів
- Коли потрібна залежність від типів об'єктів, які створюються
- Коли логіка вибору об'ємних класів складна та часто змінюється
- Коли потрібна колекція дочірних класів на вибір

## Запуск

```bash
# 1. Перевір синтаксис
npm run build

# 2. Запусти основний приклад
npm run dev

# 3. Запусти розширений приклад
npx ts-node examples/factory-example.ts

# 4. (опціональне) Запусти скомпільований код
npm start
```

---

**Тип**: Створювальний патерн (Creational Pattern)  
**Мова**: TypeScript  
**Складність**: Низька до середної
