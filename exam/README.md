# Factory Method in TypeScript

Цей проєкт демонструє породжуючий патерн **Factory Method** мовою TypeScript.

## Структура

```text
exam
├── src
│   └── creational
│       └── factory-method
│           ├── document.ts
│           ├── document-creator.ts
│           └── index.ts
├── examples
│   └── factory-method.example.ts
├── .editorconfig
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

## Ідея патерну

Factory Method визначає спільний інтерфейс для створення об'єктів, але дозволяє підкласам вирішувати, який саме клас створювати.

У прикладі:

- `Document` - спільний інтерфейс продукту;
- `PdfDocument`, `WordDocument`, `SpreadsheetDocument` - конкретні продукти;
- `DocumentCreator` - абстрактний творець із фабричним методом `createDocument`;
- `PdfDocumentCreator`, `WordDocumentCreator`, `SpreadsheetDocumentCreator` - конкретні творці.

## Запуск

```bash
npm install
npm run dev
```

Або через компіляцію:

```bash
npm run build
npm start
```

