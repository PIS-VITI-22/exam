import { ComputerFacade } from '../src/structural/facade';

function clientCode() {
    const computer = new ComputerFacade();
    computer.startComputer();
}

clientCode();