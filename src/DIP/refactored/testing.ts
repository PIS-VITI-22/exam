/**
 * ✅ TESTING EXAMPLE: Benefits of using DIP
 * 
 * This file demonstrates why DIP makes testing so much easier.
 * We can easily inject mock implementations without modifying the service.
 */

import { RefactoredNotificationService } from './NotificationService';
import { INotificationProvider } from './INotificationProvider';

// Mock implementations for testing
class MockEmailProvider implements INotificationProvider {
  sent: Array<{ recipient: string; message: string }> = [];

  send(recipient: string, message: string): void {
    this.sent.push({ recipient, message });
    console.log(`[MOCK EMAIL] Would send to ${recipient}: "${message}"`);
  }

  getType(): string {
    return 'EMAIL';
  }
}

class MockSMSProvider implements INotificationProvider {
  sent: Array<{ recipient: string; message: string }> = [];

  send(recipient: string, message: string): void {
    this.sent.push({ recipient, message });
    console.log(`[MOCK SMS] Would send to ${recipient}: "${message}"`);
  }

  getType(): string {
    return 'SMS';
  }
}

class MockPushProvider implements INotificationProvider {
  sent: Array<{ recipient: string; message: string }> = [];

  send(recipient: string, message: string): void {
    this.sent.push({ recipient, message });
    console.log(`[MOCK PUSH] Would send to ${recipient}: "${message}"`);
  }

  getType(): string {
    return 'PUSH';
  }
}

// Test Suite
console.log('===== TESTING WITH DIP =====\n');

console.log('Test 1: Single provider notification');
console.log('-----------------------------------');

const emailMock = new MockEmailProvider();
const testService1 = new RefactoredNotificationService();
testService1.registerProvider(emailMock);

const user = {
  name: 'John',
  contactData: new Map([['EMAIL', 'john@example.com']])
};

testService1.notifyUser(user, 'Test message 1');
console.log(`✓ Email provider called: ${emailMock.sent.length === 1 ? 'PASS' : 'FAIL'}`);
console.log(`✓ Correct message sent: ${emailMock.sent[0]?.message === 'Test message 1' ? 'PASS' : 'FAIL'}\n`);

console.log('Test 2: Multiple providers notification');
console.log('--------------------------------------');

const emailMock2 = new MockEmailProvider();
const smsMock = new MockSMSProvider();
const pushMock = new MockPushProvider();

const testService2 = new RefactoredNotificationService();
testService2.registerProvider(emailMock2);
testService2.registerProvider(smsMock);
testService2.registerProvider(pushMock);

const user2 = {
  name: 'Jane',
  contactData: new Map([
    ['EMAIL', 'jane@example.com'],
    ['SMS', '+1234567890'],
    ['PUSH', 'device-789']
  ])
};

testService2.notifyUser(user2, 'Alert: Security update required');

console.log(`✓ All providers called: ${emailMock2.sent.length === 1 && smsMock.sent.length === 1 && pushMock.sent.length === 1 ? 'PASS' : 'FAIL'}`);
console.log(`✓ Emails sent: ${emailMock2.sent.length}`);
console.log(`✓ SMS sent: ${smsMock.sent.length}`);
console.log(`✓ Push notifications sent: ${pushMock.sent.length}\n`);

console.log('Test 3: Selective provider notification');
console.log('--------------------------------------');

const emailMock3 = new MockEmailProvider();
testService2.registerProvider(emailMock3);

testService2.notifyUserByProvider(user2, 'Email-only message', 'EMAIL');

console.log(`✓ Only EMAIL provider called: ${emailMock3.sent.length === 1 ? 'PASS' : 'FAIL'}`);
console.log(`✓ Other providers not called: ${smsMock.sent.length === 0 ? 'PASS' : 'FAIL'}\n`);

console.log('===== BENEFITS OF DIP DEMONSTRATED =====\n');

console.log('Benefits in testing:');
console.log('1. ✅ Can inject mock implementations');
console.log('2. ✅ Can verify calls without side effects');
console.log('3. ✅ Can test different combinations of providers');
console.log('4. ✅ No need to modify NotificationService for testing');
console.log('5. ✅ Can simulate different scenarios easily');

console.log('\nWithout DIP (with concrete dependencies):');
console.log('❌ Cannot inject mock - must use real services');
console.log('❌ Real emails/SMS would be sent during tests');
console.log('❌ Cannot control behavior for testing');
console.log('❌ Tests are slow and unreliable');
console.log('❌ Cannot test edge cases easily\n');
