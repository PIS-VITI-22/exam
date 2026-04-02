/**
 * ✅ REFACTORED: High-level module depends on abstraction (interface)
 * 
 * This class follows the Dependency Inversion Principle because:
 * 1. High-level module depends on INotificationProvider abstraction, not concrete classes
 * 2. Loose coupling - can easily swap implementations
 * 3. Easy to test - can inject mock providers
 * 4. Extensible - adding new providers doesn't require changing this class (Open/Closed Principle)
 * 5. Flexible - can use different combinations of providers
 */

import { INotificationProvider } from './INotificationProvider';

interface User {
  name: string;
  contactData: Map<string, string>; // key: provider type, value: contact info
}

export class RefactoredNotificationService {
  // ✅ SOLUTION: Depend on abstraction, not concrete implementations
  private providers: Map<string, INotificationProvider> = new Map();

  /**
   * Register a notification provider
   * Follows the Open/Closed Principle - open for extension, closed for modification
   */
  registerProvider(provider: INotificationProvider): void {
    this.providers.set(provider.getType(), provider);
    console.log(`[REGISTERED] Provider: ${provider.getType()}`);
  }

  /**
   * Notify user through all registered providers that have contact data
   */
  notifyUser(user: User, message: string): void {
    for (const [providerType, provider] of this.providers) {
      if (user.contactData.has(providerType)) {
        const recipient = user.contactData.get(providerType)!;
        provider.send(recipient, message);
      }
    }
  }

  /**
   * Notify user through a specific provider
   */
  notifyUserByProvider(user: User, message: string, providerType: string): void {
    const provider = this.providers.get(providerType);
    if (provider) {
      const recipient = user.contactData.get(providerType);
      if (recipient) {
        provider.send(recipient, message);
      } else {
        console.warn(`No ${providerType} contact data for user ${user.name}`);
      }
    } else {
      console.warn(`Provider ${providerType} not registered`);
    }
  }

  /**
   * Get all registered providers
   */
  getRegisteredProviders(): string[] {
    return Array.from(this.providers.keys());
  }
}
