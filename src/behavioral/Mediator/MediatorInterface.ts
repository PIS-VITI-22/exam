export interface Mediator {
  notify(sender: Colleague, event: string, data?: any): void;
}

export abstract class Colleague {
  protected mediator: Mediator;

  constructor(mediator: Mediator) {
    this.mediator = mediator;
  }
}