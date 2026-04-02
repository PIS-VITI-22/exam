/**
 * Main entry point for Dependency Inversion Principle examples
 * 
 * This file demonstrates both the antipattern and the correct implementation
 */

console.log('\n' + '='.repeat(80));
console.log('DEPENDENCY INVERSION PRINCIPLE (DIP) - SOLID PRINCIPLES');
console.log('='.repeat(80) + '\n');

console.log('📚 DEFINITION:');
console.log('"High-level modules should not depend on low-level modules.');
console.log('Both should depend on abstractions.');
console.log('Abstractions should not depend on details.');
console.log('Details should depend on abstractions."\n');

console.log('='.repeat(80));
console.log('PART 1: ANTIPATTERN EXAMPLE (What NOT to do)');
console.log('='.repeat(80) + '\n');

// Import antipattern example
require('./DIP/antipattern/index');

console.log('\n' + '='.repeat(80));
console.log('PART 2: REFACTORED EXAMPLE (Correct Implementation)');
console.log('='.repeat(80) + '\n');

// Import refactored example
require('./DIP/refactored/index');

console.log('\n' + '='.repeat(80));
console.log('COMPARISON: ANTIPATTERN vs REFACTORED');
console.log('='.repeat(80) + '\n');

const comparisonTable = [
  ['Aspect', 'Antipattern ❌', 'Refactored ✅'],
  ['Coupling', 'Tight - depends on concrete classes', 'Loose - depends on abstraction'],
  ['Testability', 'Difficult - cannot inject mocks', 'Easy - can inject mock providers'],
  ['Extensibility', 'Hard - requires modifying NotificationService', 'Easy - just register new provider'],
  ['Flexibility', 'Limited - fixed implementation', 'High - can mix and match providers'],
  ['Maintenance', 'Brittle - changes propagate', 'Robust - changes isolated'],
  ['SOLID Compliance', 'Violates DIP, OCP', 'Follows DIP, OCP, SRP']
];

// Simple table printing
console.log('| ' + comparisonTable[0].join(' | ') + ' |');
console.log('|' + '-'.repeat(90) + '|');
for (let i = 1; i < comparisonTable.length; i++) {
  console.log('| ' + comparisonTable[i].join(' | ') + ' |');
}

console.log('\n' + '='.repeat(80));
console.log('KEY PRINCIPLES DEMONSTRATED');
console.log('='.repeat(80) + '\n');

console.log('1. ABSTRACTION FIRST');
console.log('   Define an interface (INotificationProvider) that all implementations follow\n');

console.log('2. DEPENDENCY INJECTION');
console.log('   Pass dependencies through constructor, not create them internally\n');

console.log('3. POLYMORPHISM');
console.log('   Different providers implement the same interface differently\n');

console.log('4. OPEN/CLOSED PRINCIPLE');
console.log('   Open for extension (add new providers) without modifying existing code\n');

console.log('5. SINGLE RESPONSIBILITY');
console.log('   Each provider handles only its specific notification type\n');

console.log('='.repeat(80) + '\n');
