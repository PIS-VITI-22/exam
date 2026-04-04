# Factory Method Pattern

Цей приклад реалізує порожжуючий патерн `factory method` у TypeScript.

- `Product.ts` — інтерфейс продукту.
- `ConcreteProducts.ts` — конкретні продукти.
- `Creator.ts` — абстрактний творець з фабричним методом.
- `ConcreteCreators.ts` — конкретні творці, які створюють конкретні продукти.
- `index.ts` — клієнтський код, що використовує творця через абстракцію.

## Запуск

Перед запуском переконайтеся, що встановлені Node.js та npm.

1. `npm install`
2. `npm run build`
3. `npm start`
