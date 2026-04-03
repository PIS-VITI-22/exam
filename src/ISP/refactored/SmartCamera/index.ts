import { SmartCamera } from "./SmartCamera";

console.log("=".repeat(60));
console.log("  ✅ РЕФАКТОРИНГ — SmartCamera (ISP)");
console.log("=".repeat(60));
console.log();

const camera = new SmartCamera();
camera.turnOn();
camera.startRecording();
console.log(camera.getStatus());
console.log(`  → Запис активний: ${camera.getRecordingStatus()}`);
camera.stopRecording();
console.log(camera.getStatus());

console.log();
console.log("  Спроба записувати з вимкненою камерою:");
const offCamera = new SmartCamera();
try {
  offCamera.startRecording();
} catch (e: any) {
  console.log(`  → Помилка: ${e.message}`);
}

camera.turnOff();
console.log();
console.log("✔  SmartCamera реалізує: ISwitchable + IRecordable");
console.log("=".repeat(60));
