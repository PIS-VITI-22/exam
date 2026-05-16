# Тест 14 — Command Pattern (Поведінковий патерн)

Реалізація патерну **Command** на TypeScript.

## Що це

Command — патерн, що перетворює запити на об'єкти. Завдяки цьому можна ставити запити в чергу, логувати та підтримувати скасування операцій (undo/redo).

## Структура

```
src/behavioral/Command/
├── ICommand.ts        ← інтерфейс команди
├── TextEditor.ts      ← receiver
├── WriteCommand.ts    ← конкретна команда
├── DeleteCommand.ts   ← конкретна команда
└── EditorInvoker.ts   ← invoker з підтримкою undo

examples/
└── index.ts
```

## UML

```
ICommand
+execute(): void
+undo(): void
    ▲
    |── WriteCommand
    └── DeleteCommand

EditorInvoker ──uses──> ICommand
TextEditor (Receiver)
```

## Запуск

```bash
npm install
npm run example
```

## Очікуваний вивід

```
Hello World
Hello
Hello World
Hello
```
