Курсант 223 н.г Книжник Єгор 

> Заключний іспит для перевірки знань та практичних навичок студентів

---

## Тест 1: Interface Segregation Principle (ISP)

**Тема:** Розумний будинок (Smart Home System)

### Суть принципу

> **ISP** — клієнти не повинні залежати від методів, які вони не використовують.
> Краще мати кілька маленьких спеціалізованих інтерфейсів, ніж один великий загальний.

---

## Структура каталогів

```
├── exam
│   ├── src
│   │   ├── ISP
│   │   │   ├── antipattern
│   │   │   │   └── SmartDevice
│   │   │   │       ├── ISmartDevice.ts   ← "Товстий" інтерфейс
│   │   │   │       ├── SmartLight.ts     ← Змушена реалізовувати зайве
│   │   │   │       ├── SmartThermostat.ts
│   │   │   │       └── index.ts
│   │   │   └── refactored
│   │   │       ├── interfaces.ts         ← Сегреговані інтерфейси
│   │   │       ├── SmartLight
│   │   │       │   ├── SmartLight.ts
│   │   │       │   └── index.ts
│   │   │       ├── SmartThermostat
│   │   │       │   ├── SmartThermostat.ts
│   │   │       │   └── index.ts
│   │   │       ├── SmartCamera
│   │   │       │   ├── SmartCamera.ts
│   │   │       │   └── index.ts
│   │   │       └── SmartLock
│   │   │           ├── SmartLock.ts
│   │   │           └── index.ts
│   ├── .editorconfig
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
```

---

## ❌ Антипатерн

Один інтерфейс `ISmartDevice` містить **усі можливі методи** для всіх пристроїв:

```typescript
interface ISmartDevice {
  turnOn(): void;
  setBrightness(level: number): void;   // Тільки для лампочки
  setTemperature(celsius: number): void; // Тільки для термостата
  startRecording(): void;                // Тільки для камери
  lock(): void;                          // Тільки для замка
  // ...
}
```

**Наслідки:**
- `SmartLight` змушена реалізовувати `setTemperature()`, `lock()`, `startRecording()`
- `SmartThermostat` змушений реалізовувати `setBrightness()`, `startRecording()`
- Скрізь — `throw new Error("не підтримується")` — це запах поганого коду

---

## ✅ Рефакторинг

Розбиваємо на **маленькі спеціалізовані інтерфейси**:

| Інтерфейс       | Методи                                        | Хто реалізує              |
|-----------------|-----------------------------------------------|---------------------------|
| `ISwitchable`   | `turnOn`, `turnOff`, `getStatus`              | Всі пристрої              |
| `IDimmable`     | `setBrightness`, `getBrightness`              | SmartLight                |
| `IColorable`    | `setColor`, `getColor`                        | SmartLight                |
| `IThermostatic` | `setTemperature`, `getTemperature`            | SmartThermostat           |
| `IRecordable`   | `startRecording`, `stopRecording`, `getRecordingStatus` | SmartCamera   |
| `ILockable`     | `lock`, `unlock`, `isLocked`                  | SmartLock                 |

Кожен клас реалізує **тільки свої інтерфейси**:

```typescript
class SmartLight     implements ISwitchable, IDimmable, IColorable   { }
class SmartThermostat implements ISwitchable, IThermostatic           { }
class SmartCamera    implements ISwitchable, IRecordable              { }
class SmartLock      implements ISwitchable, ILockable                { }
```

---

## Запуск

```bash
npm install

# Антипатерн
npm run antipattern

# Рефакторинг — окремо
npm run refactored:light
npm run refactored:thermostat
npm run refactored:camera
npm run refactored:lock

# Рефакторинг — всі разом
npm run refactored:all

# Все разом (антипатерн + рефакторинг)
npm run all
```
