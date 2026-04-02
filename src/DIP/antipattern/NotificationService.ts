/**
 * ❌ ANTIPATTERN: High-level module directly depends on concrete low-level modules
 * 
 * This class violates the Dependency Inversion Principle because:
 * 1. High-level module (NotificationService) depends on low-level modules (EmailService, SMSService, PushNotificationService)
 * 2. There's no abstraction layer between them
 * 3. Tight coupling makes testing and maintenance difficult
 * 4. Adding new notification providers requires modifying this class (violates Open/Closed Principle too)
 */

import { EmailService } from './EmailService';
import { SMSService } from './SMSService';
import { PushNotificationService } from './PushNotificationService';

interface User {
  name: string;
  email: string;
  phone: string;
  deviceId: string;
}

export class NotificationService {
  // ❌ PROBLEM: Direct instances of concrete services
  private emailService = new EmailService();
  private smsService = new SMSService();
  private pushService = new PushNotificationService();

  notifyUser(user: User, message: string): void {
    // ❌ PROBLEM: Directly calling methods on concrete classes
    this.emailService.send(user.email, message);
    this.smsService.send(user.phone, message);
    this.pushService.send(user.deviceId, message);
  }

  notifyByEmail(user: User, message: string): void {
    this.emailService.send(user.email, message);
  }

  notifyBySMS(user: User, message: string): void {
    this.smsService.send(user.phone, message);
  }

  notifyByPush(user: User, message: string): void {
    this.pushService.send(user.deviceId, message);
  }
}
