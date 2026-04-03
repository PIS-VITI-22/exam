# SOLID — Liskov Substitution Principle (LSP)

> **Принцип підстановки Лісков**: якщо `S` є підтипом `T`, то об'єкти типу `T` можна замінити об'єктами типу `S` без порушення коректності програми.

---

## 🚀 Швидке створення структури файлів

Виконайте одну з команд нижче в терміналі — структура проєкту створюється автоматично.

### macOS / Linux (bash)

```bash
mkdir -p exam/src/LSP/{antipattern,refactored} && \
touch exam/src/LSP/antipattern/index.ts \
      exam/src/LSP/refactored/index.ts \
      exam/package.json \
      exam/tsconfig.json \
      exam/.editorconfig \
      exam/.gitignore \
      exam/README.md && \
echo "✅ Структуру створено"
```

### Windows (PowerShell)

```powershell
New-Item -ItemType Directory -Force -Path exam/src/LSP/antipattern, exam/src/LSP/refactored
"" | Set-Content exam/src/LSP/antipattern/index.ts
"" | Set-Content exam/src/LSP/refactored/index.ts
"" | Set-Content exam/package.json
"" | Set-Content exam/tsconfig.json
"" | Set-Content exam/.editorconfig
"" | Set-Content exam/.gitignore
"" | Set-Content exam/README.md
Write-Host "✅ Структуру створено"
```

### Windows (CMD)

```cmd
mkdir exam\src\LSP\antipattern && mkdir exam\src\LSP\refactored
type nul > exam\src\LSP\antipattern\index.ts
type nul > exam\src\LSP\refactored\index.ts
type nul > exam\package.json
type nul > exam\tsconfig.json
type nul > exam\.editorconfig
type nul > exam\.gitignore
type nul > exam\README.md
echo Структуру створено
```

---

## 📂 Структура проєкту

```
exam/
├── src/
│   └── LSP/
│       ├── antipattern/
│       │   └── index.ts   ← ❌ Порушення LSP
│       └── refactored/
│           └── index.ts   ← ✅ Коректна реалізація LSP
├── .editorconfig
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Встановлення та запуск

```bash
# 1. Перейти в папку проєкту
cd exam

# 2. Встановити залежності
npm install

# 3. Запустити антипатерн (❌ демонстрація порушення)
npm run antipattern

# 4. Запустити рефакторинг (✅ коректна реалізація)
npm run refactored

# 5. Запустити обидва послідовно
npm run demo
```

---

## 🧠 Суть прикладу

### Сценарій: Система обробки платежів

| | Антипатерн ❌ | Рефакторинг ✅ |
|---|---|---|
| **Підхід** | Наслідування від одного класу | Сегреговані інтерфейси |
| **Проблема** | Підкласи кидають винятки або мовчки змінюють поведінку | Кожен тип оголошує лише те, що реально підтримує |
| **Результат** | Клієнтський код ламається | Будь-який підтип безпечно замінює базовий |

### Порушення LSP (антипатерн)

```
PaymentProcessor          ← базовий клас
├── FreePaymentProcessor  ← ❌ кидає Error замість обробки
└── LimitedPaymentProcessor ← ❌ мовчки обрізає суму + кидає Error на refund
```

### Коректна реалізація (рефакторинг)

```
IPaymentProcessor         ← базовий інтерфейс
├── StandardPaymentProcessor   implements IPaymentProcessor, IRefundable
├── FreePaymentProcessor       implements IPaymentProcessor
└── LimitedPaymentProcessor    implements ILimitedProcessor, IRefundable
```

---

## 📋 Правила LSP (Barbara Liskov, 1987)

1. **Preconditions** — підтип не може посилювати передумови (вхідні умови)
2. **Postconditions** — підтип не може послаблювати постумови (результат)
3. **Invariants** — інваріанти базового типу мають зберігатися в підтипі
4. **Exception rule** — підтип не може кидати нові типи виключень
5. **History rule** — підтип не може змінювати стан у спосіб, що базовий тип забороняє