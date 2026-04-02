/**
 * ✅ REFACTORED: Concrete Push Notification Service implementing the abstraction
 * 
 * This class implements INotificationProvider, allowing it to be used
 * interchangeably with other providers without changing the high-level module.
 */

import { INotificationProvider } from './INotificationProvider';

export class PushProvider implements INotificationProvider {
  send(recipient: string, message: string): void {
    console.log(`[PUSH] Sending to device ${recipient}: "${message}"`);
    this.logPushSent(recipient, message);
  }

  getType(): string {
    return 'PUSH';
  }

  private logPushSent(deviceId: string, _message: string): void {
    console.log(`[PUSH LOG] Push notification successfully sent to device ${deviceId}`);
  }
}
