# SOLID — Open/Closed Principle (OCP)

> **"Software entities should be open for extension, but closed for modification."**
> — Bertrand Meyer / Robert C. Martin

---

## Структура проєкту

```
exam/
└── src/
    └── OCP/
        ├── antipattern/   ← порушення OCP
        │   └── index.ts
        └── refactored/    ← правильне застосування OCP
            └── index.ts
```

---

## Антипатерн (`antipattern/index.ts`)

`PaymentProcessor` містить розгалуження `if/else` для кожного типу оплати.

```
┌──────────────────────────────────────────┐
│            PaymentProcessor              │
│  ─────────────────────────────────────   │
│  process(order, "credit_card")  ← if    │
│  process(order, "paypal")       ← else  │
│  process(order, "crypto")       ← else  │
│  ⚠️  додати "bank_transfer"     ← EDIT  │
└──────────────────────────────────────────┘
```

**Проблеми:**
- Кожен новий тип оплати змушує редагувати `PaymentProcessor`
- Ризик регресійних помилок у вже працюючому коді
- Погана тестованість окремих гілок
- Порушення SRP (клас знає забагато)

---

## Рефакторинг (`refactored/index.ts`)

Використовується патерн **Strategy** + поліморфізм.

```
         «interface»
        PaymentStrategy
        ┌─────────────┐
        │  process()  │
        │ calcFee()   │
        └──────┬──────┘
               │ implements
   ┌───────────┼───────────┬──────────────┐
   ▼           ▼           ▼              ▼
CreditCard  PayPal     Crypto      BankTransfer ✅ новий
                                   (без змін у
                                  PaymentProcessor)

        PaymentProcessor
        ┌───────────────────────┐
        │ -strategy: Strategy   │
        │  processOrder(order)  │  ← ніколи не змінюється
        └───────────────────────┘
```

**Переваги:**
- `PaymentProcessor` **закритий** для змін назавжди
- Новий тип оплати = новий клас, нуль змін у існуючому коді
- Кожна стратегія тестується ізольовано
- Легко розширювати без ризику поламати інше

---

## Запуск

```bash
npm install

# Антипатерн
npm run antipattern

# Рефакторинг
npm run refactored
```

---

## Ключовий висновок

| | Антипатерн | Рефакторинг (OCP) |
|---|---|---|
| Новий тип оплати | редагуємо існуючий клас ❌ | додаємо новий клас ✅ |
| Ризик регресій | високий ❌ | відсутній ✅ |
| Тестованість | складна ❌ | проста (ізольована) ✅ |
| Масштабованість | обмежена ❌ | необмежена ✅ |