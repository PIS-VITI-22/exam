import { Mediator, Colleague } from './MediatorInterface';
import { Waiter } from './Waiter';
import { Chef } from './Chef';
import { Customer } from './Customer';

export class RestaurantMediator implements Mediator {
  private waiter!: Waiter;
  private chef!: Chef;
  private customer!: Customer;

  constructor() {}

  setWaiter(waiter: Waiter): void {
    this.waiter = waiter;
  }

  setChef(chef: Chef): void {
    this.chef = chef;
  }

  setCustomer(customer: Customer): void {
    this.customer = customer;
  }

  notify(sender: Colleague, event: string, data?: any): void {
    switch (event) {
      case 'placeOrder':
        console.log('Медіатор: Клієнт зробив замовлення.');
        this.waiter.takeOrder(data);
        break;
      case 'orderTaken':
        console.log('Медіатор: Офіціант прийняв замовлення.');
        this.chef.cook(data);
        break;
      case 'orderCooked':
        console.log('Медіатор: Шеф-кухар приготував замовлення.');
        this.waiter.serve(data);
        break;
      case 'orderServed':
        console.log('Медіатор: Офіціант подав замовлення.');
        this.customer.receiveOrder(data);
        break;
      default:
        console.log('Невідома подія');
    }
  }
}