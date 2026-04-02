import { FileLogger } from './FileLogger';

export class UserService {
    private logger: FileLogger;
    constructor() {
        this.logger = new FileLogger();
    }
    createUser(name: string) {
        // ... створення користувача ...
        this.logger.log(`User ${name} created`);
    }
}
