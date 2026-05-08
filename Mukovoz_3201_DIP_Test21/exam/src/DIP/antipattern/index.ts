// Антипатер: порушення принципу інверсії залежностей DIP
// UserService напряму залежить від конкретного класу EmailSender.

class EmailSender {
  sendEmail(email: string, message: string): void {
    console.log(`Email sent to ${email}: ${message}`);
  }
}

class UserService {
  private emailSender: EmailSender;

  constructor() {
    // Погано: високорівневий клас сам створює низькорівневу залежність.
    this.emailSender = new EmailSender();
  }

  registerUser(email: string): void {
    console.log(`User with email ${email} registered successfully.`);

    // UserService жорстко прив'язаний саме до EmailSender.
    this.emailSender.sendEmail(email, 'Welcome to our system!');
  }
}

const userService = new UserService();
userService.registerUser('student@example.com');

/*
Проблема:
Якщо потрібно буде відправляти SMS або Telegram-повідомлення,
доведеться змінювати клас UserService.
Це порушує принцип DIP, бо бізнес-логіка залежить від конкретної реалізації.
*/
