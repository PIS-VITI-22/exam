// Правильна реалізація принципу інверсії залежностей DIP
// UserService залежить від абстракції NotificationSender, а не від конкретного класу.

interface NotificationSender {
  send(to: string, message: string): void;
}

class EmailSender implements NotificationSender {
  send(to: string, message: string): void {
    console.log(`Email sent to ${to}: ${message}`);
  }
}

class SmsSender implements NotificationSender {
  send(to: string, message: string): void {
    console.log(`SMS sent to ${to}: ${message}`);
  }
}

class TelegramSender implements NotificationSender {
  send(to: string, message: string): void {
    console.log(`Telegram message sent to ${to}: ${message}`);
  }
}

class UserService {
  constructor(private notificationSender: NotificationSender) {}

  registerUser(contact: string): void {
    console.log(`User with contact ${contact} registered successfully.`);

    // UserService не знає, як саме буде відправлено повідомлення.
    // Він працює тільки через інтерфейс NotificationSender.
    this.notificationSender.send(contact, 'Welcome to our system!');
  }
}

// Можемо легко змінювати спосіб повідомлення, не змінюючи UserService.
const emailSender = new EmailSender();
const smsSender = new SmsSender();
const telegramSender = new TelegramSender();

const emailUserService = new UserService(emailSender);
emailUserService.registerUser('student@example.com');

const smsUserService = new UserService(smsSender);
smsUserService.registerUser('+380991112233');

const telegramUserService = new UserService(telegramSender);
telegramUserService.registerUser('@student');

/*
Висновок:
UserService залежить від абстракції NotificationSender.
Конкретні реалізації EmailSender, SmsSender, TelegramSender можна змінювати або додавати без зміни бізнес-логіки.
Це відповідає принципу DIP із SOLID.
*/
