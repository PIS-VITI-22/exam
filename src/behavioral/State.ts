/**
 * State Interface
 * Declares methods that all Concrete States must implement.
 */
export interface State {
  handle(context: import('./Context').Context): void;
  toString(): string;
}
