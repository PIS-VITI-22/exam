/**
 * ✅ REFACTORED: Concrete SMS Service implementing the abstraction
 * 
 * This class implements INotificationProvider, allowing it to be used
 * interchangeably with other providers without changing the high-level module.
 */

import { INotificationProvider } from './INotificationProvider';

export class SMSProvider implements INotificationProvider {
  send(recipient: string, message: string): void {
    console.log(`[SMS] Sending to ${recipient}: "${message}"`);
    this.logSmsSent(recipient, message);
  }

  getType(): string {
    return 'SMS';
  }

  private logSmsSent(phone: string, _message: string): void {
    console.log(`[SMS LOG] SMS successfully sent to ${phone}`);
  }
}
