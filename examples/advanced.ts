/**
 * Example 2: Advanced Factory Method Pattern
 * Demonstrates custom factory selection logic
 */

import { Logistics, Transport } from '../src/creational/factory-method';
import { RoadLogistics, SeaLogistics, AirLogistics } from '../src/creational/factory-method';

/**
 * Transport selector based on cargo characteristics
 */
class SmartLogisticsSelector {
  selectLogistics(cargoWeight: number, isFragile: boolean, isUrgent: boolean): Logistics {
    // Air transport for urgent or fragile small items
    if ((isUrgent || isFragile) && cargoWeight < 40) {
      return new AirLogistics();
    }

    // Sea transport for large cargo
    if (cargoWeight > 200) {
      return new SeaLogistics();
    }

    // Road transport for medium cargo
    return new RoadLogistics();
  }
}

function demonstrateSmartSelection() {
  console.log('===== Smart Logistics Selection =====\n');

  const selector = new SmartLogisticsSelector();

  const shipments = [
    { cargo: 'Jewelry (5 tons)', weight: 5, fragile: true, urgent: true },
    { cargo: 'Furniture (18 tons)', weight: 18, fragile: false, urgent: false },
    { cargo: 'Machinery (350 tons)', weight: 350, fragile: false, urgent: false },
    { cargo: 'Medicine (15 tons)', weight: 15, fragile: false, urgent: true }
  ];

  shipments.forEach((shipment) => {
    const logistics = selector.selectLogistics(shipment.weight, shipment.fragile, shipment.urgent);
    console.log(`\nShipment: ${shipment.cargo}`);
    console.log(`Selected Logistics: ${logistics.constructor.name}`);
    logistics.planDelivery(shipment.cargo);
  });
}

demonstrateSmartSelection();
