# Dependency Inversion Principle - QUICK REFERENCE

## 🎯 Суть DIP в одному реченні

> "Залежиться від **абстракцій** (інтерфейсів), а не від **конкретних реалізацій** (класів)"

---

## ❌ ANTIPATTERN (The Wrong Way)

### Проблема
```typescript
class NotificationService {
  private emailService = new EmailService();      // ❌ Залежить від конкретного класу
  private smsService = new SMSService();          // ❌ Залежить від конкретного класу
  
  notify(user) {
    this.emailService.send(...);                  // ❌ Тісна зв'язність
    this.smsService.send(...);                    // ❌ Важко змінювати
  }
}
```

### Проблеми
- 📍 **Тісна зв'язність** - важко змінювати реалізацію
- 📍 **Неможно тестувати** - використовуються реальні сервіси
- 📍 **Жорсткість** - додавання нового типу вимагає змін класу
- 📍 **Крихкість** - зміни в залежностях впливають на весь код

---

## ✅ CORRECT WAY (Following DIP)

### Рішення
```typescript
// 1️⃣ Створюємо інтерфейс (абстракція)
interface INotificationProvider {
  send(recipient: string, message: string): void;
}

// 2️⃣ Реалізуємо конкретні провайдери
class EmailProvider implements INotificationProvider {
  send(recipient, message) { /* email logic */ }
}

class SMSProvider implements INotificationProvider {
  send(recipient, message) { /* SMS logic */ }
}

// 3️⃣ Залежимо від абстракції
class NotificationService {
  private providers: INotificationProvider[] = [];  // ✅ Залежить від інтерфейсу
  
  addProvider(provider: INotificationProvider) {
    this.providers.push(provider);                  // ✅ Слабка зв'язklist
  }
  
  notify(user) {
    for (const provider of this.providers) {
      provider.send(...);                           // ✅ Гнучко роботить з будь-яким провайдером
    }
  }
}

// 4️⃣ Використання
const service = new NotificationService();
service.addProvider(new EmailProvider());
service.addProvider(new SMSProvider());
service.notify(user);
```

### Переваги
- ✅ **Слабка зв'язність** - легко змінювати реалізацію
- ✅ **Тестованість** - можемо injectити mock provaidersі
- ✅ **Гнучкість** - легко додавати нові типи
- ✅ **Стабільність** - зміни мають локальний вплив

---

## 🔄 Порівняння: Side-by-Side

| Аспект | Antipattern ❌ | DIP ✅ |
|--------|-----------------|--------|
| **Залежність** | `EmailService` (Конкретна) | `INotificationProvider` (Абстракція) |
| **Створення** | Всередину класу (`new`) | Ззовні (Injection) |
| **Гнучкість** | Низька | Висока |
| **Тестування** | Складне | Легке |
| **Розширення** | Вимагає змін | Без змін |
| **SOLID** | Порушує DIP | Слідує DIP |

---

## 📋 Практична Шпаргалка

### Коли використовувати DIP?

✅ **Використовуйте DIP:**
- Коли класс залежить від іншого класу
- Коли потрібно тестувати з mock-об'єктами
- Коли можливо розширення / нові реалізації
- Коли код повинне бути гнучким
- Коли працюєте в команді

❌ **Можете не використовувати:**
- У простих скриптах
- Де реально тільки одна реалізація
- У "throw-away" коді
- У прототипуванні (спочатку)

---

## 🚀 Кроки Рефакторингу

### Крок 1: Визначити залежності
```typescript
class Service {
  private dependency = new ConcreteClass(); // ← Залежність
}
```

### Крок 2: Створити інтерфейс
```typescript
interface IDependency {
  doSomething(): void;
}
```

### Крок 3: Імплементувати інтерфейс
```typescript
class ConcreteClass implements IDependency {
  doSomething() { /* ... */ }
}
```

### Крок 4: Інжектити залежність
```typescript
class Service {
  constructor(private dependency: IDependency) {}
  
  doWork() {
    this.dependency.doSomething(); // ✅ Використо абстракцію
  }
}
```

### Крок 5: Використання
```typescript
const impl = new ConcreteClass();
const service = new Service(impl);
service.doWork();
```

---

## 🧪 Тестування с DIP

### Без DIP (Складне тестування)
```typescript
// ❌ Мусимо використовувати реальний EmailService
const service = new NotificationService();
service.notifyUser(user, message);
// Реальні листи будуть відправлені! 😱
```

### З DIP (Легке тестування)
```typescript
// ✅ Можемо підставити MockEmailProvider
class MockEmailProvider implements INotificationProvider {
  sent = [];
  send(recipient, message) {
    this.sent.push({ recipient, message });
  }
}

const mockProvider = new MockEmailProvider();
service.addProvider(mockProvider);
service.notifyUser(user, 'Test');

// Перевіряємо, що повідомлення було обробл
expect(mockProvider.sent.length).toBe(1); ✅
```

---

## 💡 Ключові Концепції

### Абстракція vs Конкретизація

```typescript
// ❌ Абстракція (конкретна реалізація) - Не слід залежати!
class EmailService { send() {} }

// ✅ Абстракція (інтерфейс) - Залежиться від здесь!
interface IEmailProvider { send(): void; }
```

### Dependency Injection Способи

```typescript
// 1️⃣ Constructor Injection (Рекомендується)
class Service {
  constructor(private provider: IProvider) {}
}

// 2️⃣ Property Injection
class Service {
  provider: IProvider;
}
const service = new Service();
service.provider = new ImplementationProvider();

// 3️⃣ Method Injection
class Service {
  doWork(provider: IProvider) { /* ... */ }
}

// 4️⃣ Factory Injection
class Service {
  constructor(private factory: IProviderFactory) {}
}
```

---

## 📊 Архітектурна Порівняння

### Antipattern (Tight Coupling)
```
┌─────────────────────┐
│ NotificationService │
├─────────────────────┤
│ EmailService        │ ← Tight Coupling
│ SMSService          │ ← Tight Coupling
│ PushService         │ ← Tight Coupling
└─────────────────────┘
```

### DIP (Loose Coupling)
```
┌─────────────────────────────────────┐
│ NotificationService                 │
│ (залежить від інтерфейсу)          │
├─────────────────────────────────────┤
│      INotificationProvider          │
│       ← Can be any implementation ↓ │
├─────────────────────────────────────┤
│ EmailProvider | SMSProvider | Push  │
└─────────────────────────────────────┘
```

---

## 🎓 SOLID Мнемоніка

| Літера | Принцип | Суть |
|--------|---------|------|
| **S** | Single Responsibility | Один клас - одна відповідальність |
| **O** | Open/Closed | Відкритий для розширення, закритий для змін |
| **L** | Liskov Substitution | Можна замінювати реалізації без зміни кодю |
| **I** | Interface Segregation | Маленькі спеціалізовані інтерфейси |
| **D** | Dependency Inversion | **← Залежиться від абстракцій, а не деталей** |

---

## ⚡ Швидкі Перевірки

Ваш код **правильно** викорістовує DIP, якщо:

- ✅ Модулі залежать від інтерфейсів/абстракцій
- ✅ Залежності передаються ззовні, а не створюються всередину
- ✅ Легко підставити mock-об'єкти при тестуванні
- ✅ Додавання нової реалізації не вимагає змін у esistуючому кодю
- ✅ Код гнучкий та легко розширюється

Ваш код **неправильно** викорістовує DIP, якщо:

- ❌ Модулі залежать від конкретних класів
- ❌ Залежності створюються всередину класу (`new`)
- ❌ Неможно тестувати без реальних об'єктів
- ❌ Додавання нової функції вимагає змін у багатьох файлах
- ❌ Висока зв'язність між модулями

---

## 🎯 Запам'ятай

```
НЕПРАВИЛЬНО ❌         →    ПРАВИЛЬНО ✅
─────────────────────────────────────────
Залежи від класів      →    Залежи від інтерфейсів
Створюй всередину      →    Інжекти ззовні
Один спосіб            →    Багато способів
Жорсткість            →    Гнучкість
Складно тестувати     →    Легко тестувати
```

---

**Запам'ятай: DIP інверт залежність! Залежиться від абстракцій, не від деталей!**
