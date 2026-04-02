import type { Context } from './context';

export interface State {
  handle(context: Context): void;
  name(): string;
}
