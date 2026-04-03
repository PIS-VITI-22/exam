import { SmartLight } from "./SmartLight";
import { SmartThermostat } from "./SmartThermostat";

console.log("=".repeat(60));
console.log("  ❌ АНТИПАТЕРН — Порушення ISP (Розумний будинок)");
console.log("=".repeat(60));
console.log();

// --- SmartLight ---
console.log("📦 SmartLight реалізує ISmartDevice (товстий інтерфейс):");
const light = new SmartLight();
light.turnOn();
light.setBrightness(75);
light.setColor("#FFD700");
console.log(light.getStatus());
console.log();

console.log("💥 Виклик методів, які лампочці не потрібні:");
try {
  light.setTemperature(22);
} catch (e: any) {
  console.log("  →", e.message);
}
try {
  light.startRecording();
} catch (e: any) {
  console.log("  →", e.message);
}
try {
  light.lock();
} catch (e: any) {
  console.log("  →", e.message);
}

console.log();

// --- SmartThermostat ---
console.log("📦 SmartThermostat реалізує ISmartDevice (товстий інтерфейс):");
const thermostat = new SmartThermostat();
thermostat.turnOn();
thermostat.setTemperature(24);
console.log(thermostat.getStatus());
console.log();

console.log("💥 Виклик методів, які термостату не потрібні:");
try {
  thermostat.setBrightness(50);
} catch (e: any) {
  console.log("  →", e.message);
}
try {
  thermostat.startRecording();
} catch (e: any) {
  console.log("  →", e.message);
}
try {
  thermostat.unlock();
} catch (e: any) {
  console.log("  →", e.message);
}

console.log();
console.log("⚠️  Висновок: Товстий інтерфейс змушує класи реалізовувати");
console.log("   методи, які їм не потрібні → порушення ISP!");
console.log("=".repeat(60));
