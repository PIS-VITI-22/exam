import { PaymentStrategy } from "./strategy.interface";

export class ShoppingCart {
    private amount: number = 0;
    private strategy!: PaymentStrategy;

    addAmount(value: number): void {
        this.amount += value;
    }

    setPaymentStrategy(strategy: PaymentStrategy): void {
        this.strategy = strategy;
    }

    checkout(): void {
        if (!this.strategy) {
            console.error("Payment strategy is not set!");
            return;
        }
        this.strategy.pay(this.amount);
    }
}