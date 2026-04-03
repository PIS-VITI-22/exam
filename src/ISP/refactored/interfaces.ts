/**
 * ✅ РЕФАКТОРИНГ: Interface Segregation Principle (ISP)
 *
 * Замість одного "товстого" інтерфейсу — кілька маленьких,
 * кожен з яких описує конкретну відповідальність.
 * Кожен пристрій реалізує лише ті інтерфейси, які йому потрібні.
 */

/** Базовий інтерфейс: будь-який пристрій, яким можна керувати */
export interface ISwitchable {
  turnOn(): void;
  turnOff(): void;
  getStatus(): string;
}

/** Тільки для пристроїв з освітленням */
export interface IDimmable {
  setBrightness(level: number): void;
  getBrightness(): number;
}

/** Тільки для пристроїв зі зміною кольору */
export interface IColorable {
  setColor(hex: string): void;
  getColor(): string;
}

/** Тільки для пристроїв керування температурою */
export interface IThermostatic {
  setTemperature(celsius: number): void;
  getTemperature(): number;
}

/** Тільки для пристроїв з камерою / записом */
export interface IRecordable {
  startRecording(): void;
  stopRecording(): void;
  getRecordingStatus(): boolean;
}

/** Тільки для пристроїв із замком */
export interface ILockable {
  lock(): void;
  unlock(): void;
  isLocked(): boolean;
}
