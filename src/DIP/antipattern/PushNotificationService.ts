/**
 * ❌ ANTIPATTERN: Concrete Push Notification Service
 * 
 * This is a concrete low-level module that provides push notification functionality.
 * High-level modules will directly depend on this concrete class.
 */

export class PushNotificationService {
  send(deviceId: string, message: string): void {
    console.log(`[PUSH] Sending to device ${deviceId}: "${message}"`);
    // Simulate push notification sending
    this.logPushSent(deviceId, message);
  }

  private logPushSent(deviceId: string, _message: string): void {
    console.log(`[PUSH LOG] Push notification successfully sent to device ${deviceId}`);
  }
}
