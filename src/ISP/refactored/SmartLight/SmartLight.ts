import { ISwitchable, IDimmable, IColorable } from "../interfaces";

/**
 * ✅ РЕФАКТОРИНГ: SmartLight
 *
 * Лампочка реалізує лише те, що їй потрібно:
 * ISwitchable + IDimmable + IColorable
 * Жодних зайвих методів — жодних заглушок!
 */
export class SmartLight implements ISwitchable, IDimmable, IColorable {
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
    if (level < 0 || level > 100) throw new RangeError("Яскравість: 0–100");
    this.brightness = level;
    console.log(`💡 [SmartLight] Яскравість: ${level}%`);
  }

  getBrightness(): number {
    return this.brightness;
  }

  setColor(hex: string): void {
    this.color = hex;
    console.log(`💡 [SmartLight] Колір: ${hex}`);
  }

  getColor(): string {
    return this.color;
  }
}
