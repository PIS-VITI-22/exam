import { DeliveryOrder, Customer, Courier, Warehouse } from '../src/behavioral/observer';

// --- Observers (subscribers) ---
const customer = new Customer('Олексій');
const courier = new Courier('Іван');
const warehouse = new Warehouse();

// --- Subject (observable) ---
const order = new DeliveryOrder('ORD-1042');

// Subscribe all parties to the order
order.subscribe(customer);
order.subscribe(courier);
order.subscribe(warehouse);

// Simulate delivery pipeline
order.setStatus('PICKED_UP');
order.setStatus('IN_TRANSIT');
order.setStatus('OUT_FOR_DELIVERY');
order.setStatus('DELIVERED');

console.log('\n--- Customer unsubscribes (no longer wants notifications) ---');
order.unsubscribe(customer);

// A second order that gets cancelled
const order2 = new DeliveryOrder('ORD-2077');
order2.subscribe(customer);
order2.subscribe(warehouse);

order2.setStatus('PICKED_UP');
order2.setStatus('CANCELLED');
