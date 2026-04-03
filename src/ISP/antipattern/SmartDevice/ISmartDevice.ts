/**
 * ❌ АНТИПАТЕРН: Interface Segregation Principle (ISP)
 *
 * Проблема: Один "товстий" інтерфейс ISmartDevice змушує всі пристрої
 * розумного будинку реалізовувати методи, які їм не потрібні.
 * Наприклад, лампочка змушена реалізовувати setTemperature(),
 * а термостат — setBrightness(). Це порушує ISP.
 */

export interface ISmartDevice {
  // Загальні
  turnOn(): void;
  turnOff(): void;
  getStatus(): string;

  // Освітлення — не потрібне термостату чи камері
  setBrightness(level: number): void;
  setColor(hex: string): void;

  // Температура — не потрібна лампочці чи камері
  setTemperature(celsius: number): void;
  getTemperature(): number;

  // Камера — не потрібна лампочці чи термостату
  startRecording(): void;
  stopRecording(): void;
  getRecordingStatus(): boolean;

  // Замок — не потрібен нікому, крім замка
  lock(): void;
  unlock(): void;
  isLocked(): boolean;
}
