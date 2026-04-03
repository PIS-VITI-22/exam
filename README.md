# OCP — Open/Closed Principle

## Принцип
> Програмні сутності повинні бути **відкриті для розширення**,
> але **закриті для змін**.

## Антипатерн
Клас `AreaCalculator` містить `if/else` для кожної фігури.
Щоб додати нову — треба **змінювати** вже існуючий клас. 

## Рефакторинг
Кожна фігура реалізує інтерфейс `Shape`.
`AreaCalculator` не змінюється ніколи — лише додаються нові класи. 

## Запуск
\`\`\`bash
# Антипатерн
npx ts-node src/OCP/antipattern/index.ts

# Рефакторинг
npx ts-node src/OCP/refactored/index.ts
\`\`\`

# З скриптами 
npm run antipattern
npm run refactored