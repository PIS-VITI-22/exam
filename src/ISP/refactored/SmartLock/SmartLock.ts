import { ISwitchable, ILockable } from "../interfaces";

/**
 * ✅ РЕФАКТОРИНГ: SmartLock
 *
 * Замок реалізує: ISwitchable + ILockable
 * Нічого зайвого — ні яскравості, ні температури, ні камери.
 */
export class SmartLock implements ISwitchable, ILockable {
  private isOn: boolean = false;
  private locked: boolean = true;

  turnOn(): void {
    this.isOn = true;
    console.log("🔒 [SmartLock] Замок увімкнено");
  }

  turnOff(): void {
    this.isOn = false;
    console.log("🔒 [SmartLock] Замок вимкнено");
  }

  getStatus(): string {
    return `Замок: ${this.isOn ? "ON" : "OFF"} | Стан: ${this.locked ? "🔒 LOCKED" : "🔓 UNLOCKED"}`;
  }

  lock(): void {
    this.locked = true;
    console.log("🔒 [SmartLock] Двері замкнено");
  }

  unlock(): void {
    this.locked = false;
    console.log("🔓 [SmartLock] Двері відчинено");
  }

  isLocked(): boolean {
    return this.locked;
  }
}
