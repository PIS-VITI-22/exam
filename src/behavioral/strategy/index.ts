import { ShoppingCart } from "./shopping-cart";
import { CreditCardStrategy } from "./credit-card-strategy";
import { PayPalStrategy } from "./paypal-strategy";
/**
 * Клієнтський код
 */
function runStrategyDemo() {
    const cart = new ShoppingCart();

    // Додаємо товари до кошика
    cart.addAmount(1200);
    cart.addAmount(450);

    console.log("--- Scenario 1: Payment via Credit Card ---");
    // Динамічно призначаємо стратегію оплати карткою
    cart.setPaymentStrategy(
        new CreditCardStrategy("Олександр Коваленко", "4444-5555-6666-7777")
    );
    cart.checkout();

    console.log("\n--- Scenario 2: Payment via PayPal ---");
    // Змінюємо алгоритм на PayPal без модифікації класу ShoppingCart
    cart.setPaymentStrategy(
        new PayPalStrategy("alex.k@email.ua")
    );
    cart.checkout();
}

runStrategyDemo();