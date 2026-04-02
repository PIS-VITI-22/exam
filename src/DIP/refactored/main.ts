// Демонстрація використання DIP
import { FileLogger, ConsoleLogger, UserService } from './logger';

const fileLogger = new FileLogger();
const consoleLogger = new ConsoleLogger();

const userService1 = new UserService(fileLogger);
userService1.createUser('Ivan');

const userService2 = new UserService(consoleLogger);
userService2.createUser('Petro');
