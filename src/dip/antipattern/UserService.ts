import { EmailService } from "./EmailService";

export class UserService {
  private emailService: EmailService;

  constructor() {
    this.emailService = new EmailService();
  }

  registerUser(email: string): void {
    console.log("User registered:", email);
    this.emailService.sendEmail(email, "Welcome!");
  }
}
