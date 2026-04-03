import { TrafficLight } from '../src/behavioral/State/StateContext';
import { RedState } from '../src/behavioral/State/ConcreteStates';

const trafficLight = new TrafficLight(new RedState());
console.log('=== Патерн State (Traffic Light) ===');
for (let i = 1; i <= 6; i++) {
  console.log(`Крок ${i}, стан: ${trafficLight.getStateName()}`);
  trafficLight.request();
}


