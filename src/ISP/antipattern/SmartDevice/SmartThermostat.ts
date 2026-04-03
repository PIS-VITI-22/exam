import { ISmartDevice } from "./ISmartDevice";

/**
 * ❌ АНТИПАТЕРН: SmartThermostat
 *
 * Термостат змушений реалізовувати setBrightness(), startRecording(), lock() —
 * методи, які не мають сенсу для пристрою керування температурою.
 */
export class SmartThermostat implements ISmartDevice {
  private isOn: boolean = false;
  private temperature: number = 22;

  turnOn(): void {
    this.isOn = true;
    console.log("🌡️  [SmartThermostat] Термостат увімкнено");
  }

  turnOff(): void {
    this.isOn = false;
    console.log("🌡️  [SmartThermostat] Термостат вимкнено");
  }

  getStatus(): string {
    return `Термостат: ${this.isOn ? "ON" : "OFF"} | Температура: ${this.temperature}°C`;
  }

  setTemperature(celsius: number): void {
    this.temperature = celsius;
    console.log(`🌡️  [SmartThermostat] Температуру встановлено: ${celsius}°C`);
  }

  getTemperature(): number {
    return this.temperature;
  }

  // ❌ Термостат НЕ ПОВИНЕН мати яскравість
  setBrightness(_level: number): void {
    throw new Error("❌ SmartThermostat: setBrightness() не підтримується!");
  }

  setColor(_hex: string): void {
    throw new Error("❌ SmartThermostat: setColor() не підтримується!");
  }

  // ❌ Термостат НЕ записує відео
  startRecording(): void {
    throw new Error("❌ SmartThermostat: startRecording() не підтримується!");
  }

  stopRecording(): void {
    throw new Error("❌ SmartThermostat: stopRecording() не підтримується!");
  }

  getRecordingStatus(): boolean {
    throw new Error("❌ SmartThermostat: getRecordingStatus() не підтримується!");
  }

  // ❌ Термостат НЕ є замком
  lock(): void {
    throw new Error("❌ SmartThermostat: lock() не підтримується!");
  }

  unlock(): void {
    throw new Error("❌ SmartThermostat: unlock() не підтримується!");
  }

  isLocked(): boolean {
    throw new Error("❌ SmartThermostat: isLocked() не підтримується!");
  }
}
