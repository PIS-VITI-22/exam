/**
 * ✅ REFACTORED: Abstraction Layer
 * 
 * This interface defines the contract that all notification providers must follow.
 * Now high-level modules depend on this abstraction, not concrete implementations.
 * This follows the Dependency Inversion Principle.
 */

export interface INotificationProvider {
  /**
   * Sends a notification to the specified recipient
   * @param recipient - The recipient identifier (email, phone, device id, etc.)
   * @param message - The message to send
   */
  send(recipient: string, message: string): void;

  /**
   * Get the type of this notification provider
   */
  getType(): string;
}
