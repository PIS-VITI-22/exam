# Interface Segregation Principle (ISP) - Демонстрація на TypeScript

## 📋 Опис

Цей проект демонструє **Interface Segregation Principle (ISP)** – один з п'яти принципів SOLID. ISP вказує, що клієнти не повинні залежати від інтерфейсів, які вони не використовують.

## 🎯 Мета

Показати розницю між:
- ❌ **Антипатерном**: "Fat Interface" (великий монолітний інтерфейс)
- ✅ **Правильним підходом**: Розщеплені, спеціалізовані інтерфейси

## 📁 Структура проекту

```
exam/
├── src/
│   └── ISP/
│       ├── demo.ts                    # Головна демонстрація
│       ├── antipattern/
│       │   └── index.ts              # Антипатерн - Fat Interface
│       └── refactored/
│           └── index.ts              # Правильна реалізація з ISP
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Як запустити

### Повна демонстрація (антипатерн + ISP)
```bash
npm run dev
```

### Тільки антипатерн
```bash
npm run start:antipattern
```

### Тільки рефакторинг (ISP)
```bash
npm run start:refactored
```

### Збудувати проект
```bash
npm run build
```

## ❌ АНТИПАТЕРН: Fat Interface

### Проблема
Один великий інтерфейс заставляє **ВСІ** класи реалізувати **ВСІ** методи, навіть ті, які їм не потрібні.

### Приклад:
```typescript
interface FatWorker {
  work(): void;
  eat(): void;
  sleep(): void;
  code(): void;           // Не всім потрібно
  design(): void;         // Не всім потрібно
  manageTeam(): void;     // Не всім потрібно
}

class Developer implements FatWorker {
  code(): void { /* ... */ }
  design(): void { throw new Error("не можу проектувати"); }  // ❌ Помилка!
  manageTeam(): void { throw new Error("не керую командою"); } // ❌ Помилка!
}
```

### Проблеми:
1. **Порушення LSP** - клас не може реально множити усі операції
2. **Примусові реалізації** - методи кидають помилки
3. **Непотрібні залежності** - класи залежать від методів, які не використовують
4. **Складність тестування** - потрібно обробляти помилки
5. **Важко розширювати** - додавання методу впливає на всі класи

## ✅ РІШЕННЯ: Interface Segregation

### Концепція
Розділити великий інтерфейс на кілька малих, спеціалізованих інтерфейсів:

```typescript
// 3 базові інтерфейси
interface IWorkable { work(): void; }
interface IEatable { eat(): void; }
interface ISleepable { sleep(): void; }

// Спеціалізовані інтерфейси
interface ICodeable {
  code(): void;
  reviewCode(): void;
}

interface IDesignable {
  design(): void;
  createMockups(): void;
}

interface IManageable {
  manageTeam(): void;
  planSprint(): void;
}

interface ICommunicable {
  communicateWithClient(): void;
  reportProgress(): void;
}
```

### Реалізація
```typescript
// Розробник реалізує ТІЛЬКи потрібні інтерфейси
class Developer implements IWorkable, IEatable, ISleepable, ICodeable {
  work(): void { /* ... */ }
  eat(): void { /* ... */ }
  sleep(): void { /* ... */ }
  code(): void { /* ... */ }
  reviewCode(): void { /* ... */ }
  // Без непотрібних методів! ✅
}

// Дизайнер реалізує свої інтерфейси
class Designer implements IWorkable, IEatable, ISleepable, IDesignable {
  work(): void { /* ... */ }
  eat(): void { /* ... */ }
  sleep(): void { /* ... */ }
  design(): void { /* ... */ }
  createMockups(): void { /* ... */ }
}

// Менеджер реалізує свої інтерфейси
class Manager implements IWorkable, IEatable, ISleepable, IManageable, ICommunicable {
  work(): void { /* ... */ }
  eat(): void { /* ... */ }
  sleep(): void { /* ... */ }
  manageTeam(): void { /* ... */ }
  planSprint(): void { /* ... */ }
  communicateWithClient(): void { /* ... */ }
  reportProgress(): void { /* ... */ }
}
```

## 🎯 Переваги ISP

| # | Перевага | Объяснение |
|---|----------|-----------|
| 1 | **Чітка відповідальність** | Кожен інтерфейс має одну роль |
| 2 | **Менше залежностей** | Класи залежать тільки від потрібного |
| 3 | **Легше тестувати** | Кожен тест цілиться на один інтерфейс |
| 4 | **Простіше розширювати** | Додавання функцій не впливає на інші класи |
| 5 | **Гнучкість** | Легко комбінувати інтерфейси по-новому |
| 6 | **Меньше помилок** | Немає примусових реалізацій |

## 🔄 Поліморфізм з ISP

```typescript
// Функція очікує конкретний інтерфейс
function programmingTask(coder: ICodeable) {
  coder.code();
  coder.reviewCode();
}

// Вона працює з будь-ким, хто реалізує ICodeable
programmingTask(developer);   // ✅ Працює
programmingTask(architect);   // ✅ Працює
programmingTask(manager);     // ❌ Не может - manager не ICodeable
```

## 📊 Порівняння

### Fat Interface (Антипатерн)
```
FatWorker
├── work()
├── eat()
├── sleep()
├── code()
├── design()
├── manageTeam()
├── budgetPlanning()
└── clientCommunication()
```
❌ Усім классам потрібно реалізувати всі методи

### Segregated Interfaces (ISP)
```
IWorkable          ICodeable         IManageable
├── work()         ├── code()         ├── manageTeam()
                   ├── reviewCode()   ├── planSprint()
                   
IEatable           IDesignable       ICommunicable
├── eat()          ├── design()       ├── communicateWithClient()
                   ├── createMockups()├── reportProgress()

ISleepable
├── sleep()
```
✅ Кожен клас реалізує ТІЛЬКи потрібне

## 🧪 Приклади з демонстрації

### Розробник (Developer)
```
Інтерфейси: IWorkable, IEatable, ISleepable, ICodeable
Методи: work(), eat(), sleep(), code(), reviewCode()
```

### Дизайнер (Designer)
```
Інтерфейси: IWorkable, IEatable, ISleepable, IDesignable
Методи: work(), eat(), sleep(), design(), createMockups()
```

### Менеджер (Manager)
```
Інтерфейси: IWorkable, IEatable, ISleepable, IManageable, ICommunicable
Методи: work(), eat(), sleep(), manageTeam(), planSprint(),
        communicateWithClient(), reportProgress()
```

### Архітектор (Architect) - Нова роль
```
Інтерфейси: IWorkable, IEatable, ISleepable, ICodeable, IDesignable
Методи: work(), eat(), sleep(), code(), reviewCode(), design(), createMockups()
```

Архітектор показує, як легко добавити нову роль, комбінуючи існуючі інтерфейси!

## 🎓 Квиток нерозривної пов'язана принципи

- **Single Responsibility Principle (SRP)**: Кожен інтерфейс має одну відповідальність
- **Open/Closed Principle (OCP)**: Легко розширювати без модифікації
- **Liskov Substitution Principle (LSP)**: Класи можуть замінювати один одного для їхніх інтерфейсів
- **Interface Segregation Principle (ISP)**: Цей принцип - розщеплення інтерфейсів
- **Dependency Inversion Principle (DIP)**: Залежимо від абстракцій, а не від конкретики

## 💡 Запамятай

> **ISP говорить**: "Краще мати багато специфічних інтерфейсів, ніж один універсальний інтерфейс."

## 📚 Додаткові ресурси

- [SOLID принципи](https://en.wikipedia.org/wiki/SOLID)
- [Interface Segregation Principle](https://en.wikipedia.org/wiki/Interface_segregation_principle)
- [Martin Fowler про ISP](https://martinfowler.com/bliki/InterfaceSegregation.html)

## 🔧 Технічні деталі

- **Мова**: TypeScript
- **Target**: ES2022
- **Module**: CommonJS
- **Strict mode**: Включений

---

**Демонстрація завершена!** 🎉

Цей проект показує, як применяти ISP на практиці для створення гнучкої, масштабованої та чистої архітектури.
