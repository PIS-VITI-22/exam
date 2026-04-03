import { TaxiService } from './TaxiService';

export class Passenger {
  public requestTaxi(): void {
    const service1 = TaxiService.getInstance();
    const service2 = TaxiService.getInstance();

    console.log('Служби однакові:', service1 === service2);

    service1.addTaxi('Taxi-001');
    service1.addTaxi('Taxi-002');
    service1.addTaxi('Taxi-003');

    console.log('Доступні таксі:', service1.getAvailableTaxis());

    service1.dispatchTaxi();
    service1.dispatchTaxi();

    console.log('Залишкові таксі:', service1.getAvailableTaxis());
  }
}