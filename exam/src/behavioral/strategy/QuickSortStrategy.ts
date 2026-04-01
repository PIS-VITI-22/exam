import { Strategy } from './Strategy';

export class QuickSortStrategy implements Strategy {
    execute(data: number[]): number[] {
        const arr = [...data];
        if (arr.length <= 1) return arr;
        const pivot = arr[Math.floor(arr.length / 2)];
        const left = arr.filter(x => x < pivot);
        const middle = arr.filter(x => x === pivot);
        const right = arr.filter(x => x > pivot);
        return [...this.execute(left), ...middle, ...this.execute(right)];
    }
}
