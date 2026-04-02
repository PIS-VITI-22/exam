// Краща практика: залежність від абстракції

export interface ILogger {
    log(message: string): void;
}

export class FileLogger implements ILogger {
    log(message: string) {
        console.log(`Logging to file: ${message}`);
    }
}

export class ConsoleLogger implements ILogger {
    log(message: string) {
        console.log(`Console: ${message}`);
    }
}

export class UserService {
    constructor(private logger: ILogger) {}
    createUser(name: string) {
        // ... створення користувача ...
        this.logger.log(`User ${name} created`);
    }
}

// Використання
const userService = new UserService(new FileLogger());
userService.createUser('Ivan');
