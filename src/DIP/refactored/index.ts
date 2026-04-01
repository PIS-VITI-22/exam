/**
 * ✅ REFACTORED EXAMPLE: Dependency Inversion Principle in Practice
 * 
 * This example demonstrates the correct approach using abstraction and dependency injection.
 * Benefits demonstrated:
 * 1. Loose coupling - services depend on abstractions
 * 2. Easy testing - can inject mock providers
 * 3. Extensible - can add new providers without modifying existing code
 * 4. Flexible - can configure different combinations of providers
 */

import { RefactoredNotificationService } from './NotificationService';
import { INotificationProvider } from './INotificationProvider';
import { EmailProvider } from './EmailProvider';
import { SMSProvider } from './SMSProvider';
import { PushProvider } from './PushProvider';

interface User {
  name: string;
  contactData: Map<string, string>;
}

// Create providers (low-level modules implementing the abstraction)
const emailProvider = new EmailProvider();
const smsProvider = new SMSProvider();
const pushProvider = new PushProvider();

// Create notification service (high-level module)
const notificationService = new RefactoredNotificationService();

// Register providers (dependency injection)
notificationService.registerProvider(emailProvider);
notificationService.registerProvider(smsProvider);
notificationService.registerProvider(pushProvider);

// Create a user with contact data
const user: User = {
  name: 'Jane Smith',
  contactData: new Map([
    ['EMAIL', 'jane@example.com'],
    ['SMS', '+1987654321'],
    ['PUSH', 'device-456']
  ])
};

console.log('===== REFACTORED EXAMPLE (Following DIP) =====\n');

console.log('Benefits of this approach:\n');
console.log('✅ Loose coupling - depends on INotificationProvider interface');
console.log('✅ Easy to test - can inject mock providers');
console.log('✅ Extensible - adding new providers requires no changes to NotificationService');
console.log('✅ Flexible - can use different provider combinations');
console.log('✅ Maintainable - clear separation of concerns\n');

console.log('Registered providers:', notificationService.getRegisteredProviders());
console.log('\n===== SENDING NOTIFICATIONS =====\n');

// Notify user through all channels
notificationService.notifyUser(user, 'Your account has been successfully verified!');

console.log('\n===== TARGETED NOTIFICATIONS =====\n');

// Notify through specific provider
console.log('Sending only via EMAIL:');
notificationService.notifyUserByProvider(user, 'Special offer available', 'EMAIL');

console.log('\n===== TESTING SCENARIO =====\n');

// Easy to test - can swap with mock implementation
class MockEmailProvider implements INotificationProvider {
  send(recipient: string, message: string): void {
    console.log(`[MOCK EMAIL] Would send to ${recipient}: "${message}"`);
  }
  getType(): string {
    return 'EMAIL';
  }
}

console.log('In testing, we can inject mock providers:');
const testService = new RefactoredNotificationService();
testService.registerProvider(new MockEmailProvider());

const testUser: User = {
  name: 'Test User',
  contactData: new Map([['EMAIL', 'test@example.com']])
};

console.log('Calling with mock provider:');
testService.notifyUser(testUser, 'This is a test message');

console.log('\n===== EXTENSIBILITY DEMO =====\n');

// Easy to add new provider WITHOUT modifying NotificationService
class SlackProvider implements INotificationProvider {
  send(recipient: string, message: string): void {
    console.log(`[SLACK] Sending to channel ${recipient}: "${message}"`);
  }
  getType(): string {
    return 'SLACK';
  }
}

const slackProvider = new SlackProvider();
notificationService.registerProvider(slackProvider);

console.log('New provider registered: SLACK');
console.log('Updated providers:', notificationService.getRegisteredProviders());

const userWithSlack: User = {
  name: 'Developer',
  contactData: new Map([
    ['EMAIL', 'dev@example.com'],
    ['SLACK', '#notifications']
  ])
};

console.log('\nNotifying with new provider:');
notificationService.notifyUser(userWithSlack, 'Build pipeline completed successfully');
