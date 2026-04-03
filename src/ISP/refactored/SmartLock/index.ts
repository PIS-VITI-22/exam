import { SmartLock } from "./SmartLock";

console.log("=".repeat(60));
console.log("  ✅ РЕФАКТОРИНГ — SmartLock (ISP)");
console.log("=".repeat(60));
console.log();

const lock = new SmartLock();
lock.turnOn();
console.log(lock.getStatus());
console.log(`  → Замкнено: ${lock.isLocked()}`);

lock.unlock();
console.log(lock.getStatus());
console.log(`  → Замкнено: ${lock.isLocked()}`);

lock.lock();
console.log(lock.getStatus());

lock.turnOff();
console.log();
console.log("✔  SmartLock реалізує: ISwitchable + ILockable");
console.log("=".repeat(60));
