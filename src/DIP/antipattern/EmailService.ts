/**
 * ❌ ANTIPATTERN: Concrete Email Service
 * 
 * This is a concrete low-level module that provides email sending functionality.
 * High-level modules will directly depend on this concrete class,
 * which violates the Dependency Inversion Principle.
 */

export class EmailService {
  send(email: string, message: string): void {
    console.log(`[EMAIL] Sending to ${email}: "${message}"`);
    // Simulate email sending
    this.logEmailSent(email, message);
  }

  private logEmailSent(email: string, _message: string): void {
    console.log(`[EMAIL LOG] Email successfully sent to ${email}`);
  }
}
