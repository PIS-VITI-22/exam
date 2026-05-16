# Structural Pattern: Decorator

## Опис

**Decorator** — структурний патерн проектування, що дозволяє динамічно додавати об'єктам нову функціональність, загортаючи їх у корисні «обгортки».

## Структура

```
exam/
├── src/
│   └── structural/
│       └── decorator/
│           └── index.ts          # Інтерфейс, компоненти, декоратори
├── examples/
│   └── decorator.example.ts      # Приклади використання
├── .editorconfig
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## UML-схема

```
     «interface»
       Coffee
   ┌─────────────┐
   │ getCost()   │
   │ getDesc()   │
   └──────┬──────┘
          │ implements
    ┌─────┴──────────┐
    │                │
SimpleCoffee     CoffeeDecorator (abstract)
 Espresso          │ wrappee: Coffee
                   │
          ┌────────┼────────────┐
          │        │            │
     MilkDecorator  SugarDecorator  WhipDecorator ...
```

## Учасники

| Клас / Інтерфейс    | Роль                                                               |
|---------------------|--------------------------------------------------------------------|
| `Coffee`            | **Component** — інтерфейс, спільний для компонентів і декораторів |
| `SimpleCoffee`      | **ConcreteComponent** — базова реалізація без добавок             |
| `Espresso`          | **ConcreteComponent** — ще один базовий компонент                 |
| `CoffeeDecorator`   | **BaseDecorator** — зберігає посилання на загорнутий об'єкт       |
| `MilkDecorator`     | **ConcreteDecorator** — додає молоко (+5 грн)                     |
| `SugarDecorator`    | **ConcreteDecorator** — додає цукор (+2 грн)                      |
| `WhipDecorator`     | **ConcreteDecorator** — додає збиті вершки (+7 грн)               |
| `VanillaDecorator`  | **ConcreteDecorator** — додає ваніль (+4 грн)                     |
| `CaramelDecorator`  | **ConcreteDecorator** — додає карамель (+6 грн)                   |

## Встановлення та запуск

```bash
npm install
npm run example
```

## Переваги патерну

- Розширює поведінку об'єкта **без зміни його класу**
- Можна комбінувати декілька декораторів у будь-якому порядку
- Дотримується принципів **Open/Closed** та **Single Responsibility**
- Є гнучкою альтернативою розширенню через спадкування
