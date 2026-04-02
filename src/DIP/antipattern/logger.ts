// Антипатерн: високий рівень залежить від низького
// Проблеми:
// - UserService жорстко залежить від конкретної реалізації FileLogger
// - Неможливо легко змінити спосіб логування (наприклад, на ConsoleLogger)
// - Ускладнюється тестування (неможливо підставити мок-логер)
// - Порушення DIP: високорівневий модуль залежить від низькорівневого

class FileLogger {
    log(message: string) {
        console.log(`Logging to file: ${message}`);
    }
}

class UserService {
    private logger: FileLogger;
    constructor() {
        this.logger = new FileLogger();
    }
    createUser(name: string) {
        // ... створення користувача ...
        this.logger.log(`User ${name} created`);
    }
}

// Використання
const userService = new UserService();
userService.createUser('Ivan');
