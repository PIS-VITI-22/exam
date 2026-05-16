import {
  PaymentContext,
  CardPayment,
  CashPayment,
  CryptoPayment
} from "../src/behavioral/strategy";

const payment = new PaymentContext(new CardPayment());

payment.executePayment(1200);

payment.setStrategy(new CashPayment());
payment.executePayment(500);

payment.setStrategy(new CryptoPayment());
payment.executePayment(3000);
