/**
 * ANTIPATTERN EXAMPLE: Dependency Inversion Principle Violation
 * 
 * This example demonstrates what NOT to do when implementing notification services.
 * The high-level module (NotificationService) directly depends on low-level modules
 * (EmailService, SMSService, PushNotificationService), creating tight coupling.
 */

import { NotificationService } from './NotificationService';

interface User {
  name: string;
  email: string;
  phone: string;
  deviceId: string;
}

// Create a user
const user: User = {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1234567890',
  deviceId: 'device-123'
};

// Create notification service with tight coupling
const notificationService = new NotificationService();

console.log('===== ANTIPATTERN EXAMPLE =====\n');
console.log('Problems with this approach:\n');
console.log('1. NotificationService directly depends on concrete classes');
console.log('2. Tight coupling makes testing difficult (cannot inject mocks)');
console.log('3. Adding new notification types requires modifying NotificationService');
console.log('4. Cannot reuse the same logic with different implementations\n');

console.log('===== EXECUTION =====\n');

// Notify user through all channels
notificationService.notifyUser(user, 'Important: Your account needs verification');

console.log('\n===== ISSUES =====\n');
console.log('❌ Testing: Cannot easily mock EmailService, SMSService, or PushNotificationService');
console.log('❌ Flexibility: Cannot swap implementations without modifying NotificationService');
console.log('❌ Scalability: Adding new notification type requires code change');
console.log('❌ Maintenance: High coupling makes code brittle and hard to maintain');
