import { ISwitchable, IRecordable } from "../interfaces";

/**
 * ✅ РЕФАКТОРИНГ: SmartCamera
 *
 * Камера реалізує: ISwitchable + IRecordable
 * Нічого зайвого — ні яскравості, ні температури, ні замка.
 */
export class SmartCamera implements ISwitchable, IRecordable {
  private isOn: boolean = false;
  private recording: boolean = false;

  turnOn(): void {
    this.isOn = true;
    console.log("📷 [SmartCamera] Камеру увімкнено");
  }

  turnOff(): void {
    if (this.recording) this.stopRecording();
    this.isOn = false;
    console.log("📷 [SmartCamera] Камеру вимкнено");
  }

  getStatus(): string {
    return `Камера: ${this.isOn ? "ON" : "OFF"} | Запис: ${this.recording ? "▶ REC" : "⏹ STOP"}`;
  }

  startRecording(): void {
    if (!this.isOn) throw new Error("Камера вимкнена — увімкніть спочатку!");
    this.recording = true;
    console.log("📷 [SmartCamera] ▶ Запис розпочато");
  }

  stopRecording(): void {
    this.recording = false;
    console.log("📷 [SmartCamera] ⏹ Запис зупинено");
  }

  getRecordingStatus(): boolean {
    return this.recording;
  }
}
