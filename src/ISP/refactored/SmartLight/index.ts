import { SmartLight } from "./SmartLight";

console.log("=".repeat(60));
console.log("  ✅ РЕФАКТОРИНГ — SmartLight (ISP)");
console.log("=".repeat(60));
console.log();

const light = new SmartLight();
light.turnOn();
light.setBrightness(80);
light.setColor("#FF6B35");
console.log(light.getStatus());
console.log(`  → Яскравість: ${light.getBrightness()}%`);
console.log(`  → Колір: ${light.getColor()}`);
light.turnOff();
console.log(light.getStatus());
console.log();
console.log("✔  SmartLight реалізує: ISwitchable + IDimmable + IColorable");
console.log("   Жодних зайвих методів!");
console.log("=".repeat(60));
