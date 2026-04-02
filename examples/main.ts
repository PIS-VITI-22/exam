/**
 * Example 1: Basic Factory Method Pattern Usage
 * Demonstrates how different logistics companies use the factory method
 */

import { RoadLogistics, SeaLogistics, AirLogistics } from '../src/creational/factory-method';

function main() {
  console.log('===== Factory Method Pattern Example =====\n');

  // Example 1: Road Logistics
  console.log('📍 Scenario 1: Road Transport');
  const roadLogistics = new RoadLogistics();
  roadLogistics.planDelivery('Heavy Machinery (15 tons)');

  console.log('\n' + '='.repeat(50) + '\n');

  // Example 2: Sea Logistics
  console.log('📍 Scenario 2: Sea Transport');
  const seaLogistics = new SeaLogistics();
  seaLogistics.planDelivery('Container Shipment (400 tons)');

  console.log('\n' + '='.repeat(50) + '\n');

  // Example 3: Air Logistics
  console.log('📍 Scenario 3: Air Transport');
  const airLogistics = new AirLogistics();
  airLogistics.planDelivery('Fragile Electronics (30 tons)');

  console.log('\n' + '='.repeat(50) + '\n');

  // Example 4: Using polymorphism
  console.log('📍 Scenario 4: Dynamic Selection');
  const logistics = [roadLogistics, seaLogistics, airLogistics];
  const cargos = [
    'Standard Goods (10 tons)',
    'Bulk Materials (350 tons)',
    'Urgent Packages (25 tons)'
  ];

  logistics.forEach((logistic, index) => {
    console.log(`Delivery ${index + 1}:`);
    logistic.planDelivery(cargos[index]);
    console.log();
  });
}

main();
