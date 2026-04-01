/**
 * ✅ REFACTORED: Concrete Email Service implementing the abstraction
 * 
 * This class implements INotificationProvider, allowing it to be used
 * interchangeably with other providers without changing the high-level module.
 */

import { INotificationProvider } from './INotificationProvider';

export class EmailProvider implements INotificationProvider {
  send(recipient: string, message: string): void {
    console.log(`[EMAIL] Sending to ${recipient}: "${message}"`);
    this.logEmailSent(recipient, message);
  }

  getType(): string {
    return 'EMAIL';
  }

  private logEmailSent(email: string, _message: string): void {
    console.log(`[EMAIL LOG] Email successfully sent to ${email}`);
  }
}
