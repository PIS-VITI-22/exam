/**
 * ❌ ANTIPATTERN: Concrete SMS Service
 * 
 * This is a concrete low-level module that provides SMS sending functionality.
 * High-level modules will directly depend on this concrete class,
 * which violates the Dependency Inversion Principle.
 */

export class SMSService {
  send(phone: string, message: string): void {
    console.log(`[SMS] Sending to ${phone}: "${message}"`);
    // Simulate SMS sending
    this.logSmsSent(phone, message);
  }

  private logSmsSent(phone: string, _message: string): void {
    console.log(`[SMS LOG] SMS successfully sent to ${phone}`);
  }
}
