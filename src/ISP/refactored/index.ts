import { GlovoRefactored } from './glovo';
import { TaxiRefactored } from './taxi';

console.log("=== РЕФАКТОРИНГ ===");
const glovoRefactored = new GlovoRefactored();
glovoRefactored.deliverFood("Замовлення піци #123");

const taxiRefactored = new TaxiRefactored();
taxiRefactored.ridePassenger("Іван", "Аеропорт");