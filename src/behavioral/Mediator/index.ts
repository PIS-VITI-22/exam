import { RestaurantMediator } from './RestaurantMediator';
import { Waiter } from './Waiter';
import { Chef } from './Chef';
import { Customer } from './Customer';

const mediator = new RestaurantMediator();

const customer = new Customer(mediator);
const waiter = new Waiter(mediator);
const chef = new Chef(mediator);

mediator.setWaiter(waiter);
mediator.setChef(chef);
mediator.setCustomer(customer);

// Start the process
customer.placeOrder('Pizza');