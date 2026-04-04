import { INotificationService } from "./interfaces/INotificationService";

export class UserService {
  constructor(
    private notificationService: INotificationService
  ) {}

  registerUser(email: string): void {
    console.log("User registered:", email);
    this.notificationService.send(email, "Welcome!");
  }
}
