/**
 * Factory Method Pattern - Product Interface
 * Defines the interface for objects that the factory method will create
 */

export interface Transport {
  deliver(cargo: string): void;
  getCapacity(): number;
  getType(): string;
}
