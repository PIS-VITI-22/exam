import { Context } from '../src/behavioral/strategy/Context';
import { BubbleSortStrategy } from '../src/behavioral/strategy/BubbleSortStrategy';
import { QuickSortStrategy } from '../src/behavioral/strategy/QuickSortStrategy';

const data = [5, 3, 8, 1, 9, 2, 7, 4, 6];

const context = new Context(new BubbleSortStrategy());
console.log('Bubble Sort:', context.executeStrategy(data));

context.setStrategy(new QuickSortStrategy());
console.log('Quick Sort: ', context.executeStrategy(data));
