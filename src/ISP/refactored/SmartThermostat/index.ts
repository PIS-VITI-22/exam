import { SmartThermostat } from "./SmartThermostat";

console.log("=".repeat(60));
console.log("  ✅ РЕФАКТОРИНГ — SmartThermostat (ISP)");
console.log("=".repeat(60));
console.log();

const thermostat = new SmartThermostat();
thermostat.turnOn();
thermostat.setTemperature(23);
console.log(thermostat.getStatus());
console.log(`  → Поточна температура: ${thermostat.getTemperature()}°C`);

try {
  thermostat.setTemperature(100); // Вийде за межі
} catch (e: any) {
  console.log(`  → Валідація: ${e.message}`);
}

thermostat.turnOff();
console.log(thermostat.getStatus());
console.log();
console.log("✔  SmartThermostat реалізує: ISwitchable + IThermostatic");
console.log("=".repeat(60));
