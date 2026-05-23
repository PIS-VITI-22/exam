import { Shop } from './strategy/Shop';
import { CashPayment } from './strategy/CashPayment';
import { CardPayment } from './strategy/CardPayment';
import { OnlinePayment } from './strategy/OnlinePayment';

const shop = new Shop(new CashPayment());
shop.checkout(500);

shop.setStrategy(new CardPayment());
shop.checkout(1200);

shop.setStrategy(new OnlinePayment());
shop.checkout(300);
