import { UserService } from "./UserService";
import { EmailService } from "./services/EmailService";
import { SMSService } from "./services/SMSService";

const notificationService = new EmailService();

const userService = new UserService(notificationService);
userService.registerUser("test@example.com");
