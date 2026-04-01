/**
 * Factory Pattern - Practical Example
 * Vehicle Rental System using Factory Pattern
 */

import { VehicleFactory, VehicleType } from '../src/creational/factory/VehicleFactory';

// Example: Creating a fleet of vehicles for rental
const vehicleOrders: { customerName: string; vehicleType: VehicleType }[] = [
  { customerName: 'John Doe', vehicleType: 'car' },
  { customerName: 'Charlie Brown', vehicleType: 'airplane' },
];

console.log('\n' + '='.repeat(70));
console.log('VEHICLE RENTAL SYSTEM - FACTORY PATTERN DEMONSTRATION');
console.log('='.repeat(70));

vehicleOrders.forEach(({ customerName, vehicleType }) => {
  console.log(`\n📋 Rental Request - Customer: ${customerName}`);
  console.log('-'.repeat(70));

  try {
    const vehicle = VehicleFactory.createVehicle(vehicleType);

    console.log(`✅ Vehicle Assigned: ${vehicle.name}`);
    console.log(`   Type: ${vehicle.type}`);
    console.log(`\n   Status:`);

    vehicle.start();
    vehicle.drive();
    vehicle.stop();
  } catch (error) {
    console.error(`❌ Error: ${error}`);
  }
});

console.log('\n' + '='.repeat(70));
console.log('✨ Factory Pattern Successfully Demonstrated!');
console.log('='.repeat(70) + '\n');
