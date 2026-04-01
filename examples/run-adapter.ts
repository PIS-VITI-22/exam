import { LegacyArmyDatabase, ArmyDatabaseAdapter } from "../src/structural/adapter/personnel-adapter";

// --- ДЕМОНСТРАЦІЯ (Test 5) ---

console.log("=========================================");
console.log("       TEST 5: ADAPTER PATTERN           ");
console.log("=========================================\n");

// 1. Створюємо екземпляр старої системи
const oldDatabase = new LegacyArmyDatabase();

// 2. "Обгортаємо" стару систему в наш Адаптер
const adapter = new ArmyDatabaseAdapter(oldDatabase);

// 3. Тепер наша нова система чергувань може легко отримувати дані у форматі об'єктів
console.log("--- Запит даних курсанта №1 ---");
const cadet1 = adapter.getCadet(1);
console.log("Результат (Готовий до використання об'єкт):");
console.log(cadet1);

console.log("\n--- Запит даних курсанта №2 ---");
const cadet2 = adapter.getCadet(2);
console.log("Результат (Готовий до використання об'єкт):");
console.log(cadet2);
