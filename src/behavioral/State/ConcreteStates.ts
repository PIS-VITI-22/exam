import { State, TrafficLightContext } from './State';
import { TrafficLight } from './StateContext';

export class RedState implements State {
  handle(context: TrafficLightContext): void {
    console.log('[State] RED: Стій! Чекай 30 секунд.');
    context.setState(new GreenState());
  }
}

export class GreenState implements State {
  handle(context: TrafficLightContext): void {
    console.log('[State] GREEN: Йди! 30 секунд.');
    context.setState(new YellowState());
  }
}

export class YellowState implements State {
  handle(context: TrafficLightContext): void {
    console.log('[State] YELLOW: Підготуйся зупинитися. 5 секунд.');
    context.setState(new RedState());
  }
}
