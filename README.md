# Проект: Structural Facade (Test 9)

## Опис завдання
Реалізувати структурний патерн **Facade** на TypeScript відповідно до наступної структури:

- `src/structural/facade/index.ts` — підсистеми + фасад + приклад використання
- `examples/facadeExample.ts` — клієнтський запуск фасаду

Треба закомпонувати так, щоб клієнт отримував простий API замість прямого виклику підсистем.

---

## Файлова структура

```
exam_new/
├── src/
│   └── structural/
│       └── facade/
│           └── index.ts
├── examples/
│   └── facadeExample.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Рекомендувані команди

1. Встановлення залежностей:

```bash
npm install
```

2. КОМПІЛЯЦІЯ (type check + build):

```bash
npm run build
```

3. Запуск компільованого результату:

```bash
npm run start
```

4. Запуск без компіляції (ts-node):

```bash
npm run facade
```

---

## Очікуваний результат
Для вдалого виконання будь-якої з команд в консолі має вивестися:

```
Facade initializes subsystems:
SubsystemA: Operation A1
SubsystemA: Operation A2
SubsystemB: Operation B1
SubsystemB: Operation B2
Facade: Full work completed.
```

---

## Деталі реалізації у `src/structural/facade/index.ts`

- `SubsystemA` з методами `operationA1`, `operationA2`
- `SubsystemB` з методами `operationB1`, `operationB2`
- `Facade` з методом `doFullWork`, який викликає всі підсистемні методи та повертає результати
- `clientCode` створює `Facade` і друкує результат у консоль

---

## Валідація
1. `npx tsc src/structural/facade/index.ts --noEmit` — перевірка синтаксису/типів
2. `npm run facade` — перевірка runtime
3. `npm run start` — перевірка зкомпільованого коду
