# Factory Method Design Pattern - TypeScript

> Реалізація породжуючого патерну **Factory Method** на мові програмування TypeScript

## 📋 Опис проекту

Проект демонструє реалізацію паттерну Factory Method, який дозволяє створювати об'єкти без указання їхніх конкретних класів. Замість цього, об'єкти створюються через абстрактний інтерфейс.

У цьому прикладі система логістики використовує Factory Method для створення різних видів транспорту (фури та кораблі).

## 🏗️ Структура проекту

```
├── exam
│   ├── src/
│   │   └── creational/
│   │       └── factory-method/
│   │           ├── product.interface.ts        # Інтерфейс продукту
│   │           ├── concrete-products.ts        # Конкретні реалізації (Truck, Ship)
│   │           ├── creator.ts                  # Абстрактний creator та його реалізації
│   │           └── main.ts                     # Точка входу додатку
│   ├── dist/                                    # Скомпільовані JavaScript файли
│   ├── package.json                             # Залежності проекту
│   ├── tsconfig.json                            # Конфігурація TypeScript
│   └── README.md
```

## 🚀 Як запустити проект

### Передумови
- Node.js (v14+)
- npm

### Кроки запуску

#### 1️⃣ Встановлення залежностей
```bash
npm install
```

#### 2️⃣ Запуск через npm script (рекомендується)
```bash
npm test
```

#### 3️⃣ Альтернативно: Компіляція та запуск Java​Script
```bash
npx tsc && node dist/creational/factory-method/main.js
```

#### 4️⃣ Запуск TypeScript безпосередньо
```bash
npx ts-node src/creational/factory-method/main.ts
```

### Очікуваний вивід
```
=== Запуск Factory Method ===
Логістика каже: Доставка фурою по шосе.
Логістика каже: Доставка контейнеровозом по морю.
```

## 📚 Як працює Factory Method

### Компоненти паттерну

#### 1. **Product Interface** (`product.interface.ts`)
```typescript
export interface Transport {
    deliver(): string;
}
```
Визначає спільний інтерфейс для всіх видів транспорту.

#### 2. **Concrete Products** (`concrete-products.ts`)
- **Truck**: Реалізує доставку по шосе
- **Ship**: Реалізує доставку по морю

#### 3. **Abstract Creator** (`creator.ts`)
```typescript
export abstract class Logistics {
    public abstract createTransport(): Transport;
    
    public planDelivery(): string {
        const transport = this.createTransport();
        return `Логістика каже: ${transport.deliver()}`;
    }
}
```
- `createTransport()` - абстрактний метод фабрики
- `planDelivery()` - використовує транспорт, не знаючи його конкретного типу

#### 4. **Concrete Creators**
- **RoadLogistics**: Створює Truck
- **SeaLogistics**: Створює Ship

### Принцип роботи

```
┌─────────────────────────────────────┐
│         Клієнтський код             │
└──────────────┬──────────────────────┘
               │
               ▼
    ┌──────────────────────┐
    │  RoadLogistics       │ ◄─── Вибір типу логістики
    │  SeaLogistics        │
    └──────────────┬───────┘
                   │
                   ▼
        ┌──────────────────┐
        │ createTransport()│ ◄─── Factory Method
        └────────┬─────────┘
                 │
        ┌────────┴────────┐
        ▼                 ▼
     Truck            Ship
     (доставляє      (доставляє
      по шосе)      по морю)
```

### Переваги паттерну

✅ **Слабка зв'язаність** - клієнтський код не залежить від конкретних класів  
✅ **Легко розширяти** - додавання нового типу транспорту не вимагає змін у клієнтському коді  
✅ **Централізоване управління** - логіка створення об'єктів в одному місці  
✅ **Дотримання Open/Closed принципу** - відкрито для розширення, закрито для модифікації

## 💡 Приклад використання

```typescript
// Клієнтський код - не залежить від конкретних типів
const road = new RoadLogistics();
console.log(road.planDelivery());  // Автоматично створює Truck

const sea = new SeaLogistics();
console.log(sea.planDelivery());   // Автоматично створює Ship
```

## 📖 Додаткові ресурси

- [Design Patterns: Elements of Reusable Object-Oriented Software](https://en.wikipedia.org/wiki/Design_Patterns)
- [Factory Method Pattern](https://refactoring.guru/design-patterns/factory-method)
- [TypeScript Documentation](https://www.typescriptlang.org/)