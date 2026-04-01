/**
 * Product Interface
 * Defines the contract for all vehicle types
 */
export interface Vehicle {
  name: string;
  type: string;
  start(): void;
  stop(): void;
  drive(): void;
}
