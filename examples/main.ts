import { ComputerBuilder, Director } from '../src/creational/builder/builder.js';

const director = new Director();
const builder = new ComputerBuilder();
director.setBuilder(builder);

console.log('--- Збірка: Офісний ПК ---');
director.buildOfficePC();
builder.getProduct().listParts();

console.log('\n--- Збірка: Ігровий ПК ---');
director.buildGamingPC();
builder.getProduct().listParts();
