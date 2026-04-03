import { ISwitchable, IThermostatic } from "../interfaces";

/**
 * ✅ РЕФАКТОРИНГ: SmartThermostat
 *
 * Термостат реалізує: ISwitchable + IThermostatic
 * Нічого зайвого — ні яскравості, ні камери, ні замка.
 */
export class SmartThermostat implements ISwitchable, IThermostatic {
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
    if (celsius < 5 || celsius > 35) throw new RangeError("Температура: 5–35°C");
    this.temperature = celsius;
    console.log(`🌡️  [SmartThermostat] Температуру встановлено: ${celsius}°C`);
  }

  getTemperature(): number {
    return this.temperature;
  }
}
