/**
 * Factory Pattern - Main Entry Point
 * Demonstrates the Factory design pattern
 */

import { VehicleFactory, VehicleType } from './VehicleFactory';

// Create different types of vehicles using the factory
const vehicleTypes: VehicleType[] = ['car', 'airplane'];

console.log('='.repeat(60));
console.log('Factory Pattern - Vehicle Example');
console.log('='.repeat(60));

vehicleTypes.forEach((type) => {
  console.log(`\nCreating: ${type.toUpperCase()}`);
  const vehicle = VehicleFactory.createVehicle(type);

  console.log(`Name: ${vehicle.name}`);
  console.log(`Type: ${vehicle.type}`);

  vehicle.start();
  vehicle.drive();
  vehicle.stop();
});

console.log('\n' + '='.repeat(60));
