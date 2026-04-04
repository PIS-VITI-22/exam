export class EmailService {
  sendEmail(to: string, message: string): void {
    console.log(`Sending EMAIL to ${to}: ${message}`);
  }
}
