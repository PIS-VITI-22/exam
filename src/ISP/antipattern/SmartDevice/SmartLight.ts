import { ISmartDevice } from "./ISmartDevice";

/**
 * ❌ АНТИПАТЕРН: SmartLight
 *
 * Лампочка змушена реалізовувати setTemperature(), startRecording(),
 * lock() та інші методи, які до освітлення не мають жодного відношення.
 * Результат — "заглушки" (stubs) із порожньою логікою або помилками.
 */
export class SmartLight implements ISmartDevice {
  private isOn: boolean = false;
  private brightness: number = 100;
  private color: string = "#FFFFFF";

  turnOn(): void {
    this.isOn = true;
    console.log("💡 [SmartLight] Лампочку увімкнено");
  }

  turnOff(): void {
    this.isOn = false;
    console.log("💡 [SmartLight] Лампочку вимкнено");
  }

  getStatus(): string {
    return `Лампочка: ${this.isOn ? "ON" : "OFF"} | Яскравість: ${this.brightness}% | Колір: ${this.color}`;
  }

  setBrightness(level: number): void {
    this.brightness = level;
    console.log(`💡 [SmartLight] Яскравість встановлено: ${level}%`);
  }

  setColor(hex: string): void {
    this.color = hex;
    console.log(`💡 [SmartLight] Колір встановлено: ${hex}`);
  }

  // ❌ Лампочка НЕ ПОВИННА мати температуру — але інтерфейс змушує
  setTemperature(_celsius: number): void {
    throw new Error("❌ SmartLight: setTemperature() не підтримується!");
  }

  getTemperature(): number {
    throw new Error("❌ SmartLight: getTemperature() не підтримується!");
  }

  // ❌ Лампочка НЕ записує відео
  startRecording(): void {
    throw new Error("❌ SmartLight: startRecording() не підтримується!");
  }

  stopRecording(): void {
    throw new Error("❌ SmartLight: stopRecording() не підтримується!");
  }

  getRecordingStatus(): boolean {
    throw new Error("❌ SmartLight: getRecordingStatus() не підтримується!");
  }

  // ❌ Лампочка НЕ є замком
  lock(): void {
    throw new Error("❌ SmartLight: lock() не підтримується!");
  }

  unlock(): void {
    throw new Error("❌ SmartLight: unlock() не підтримується!");
  }

  isLocked(): boolean {
    throw new Error("❌ SmartLight: isLocked() не підтримується!");
  }
}
