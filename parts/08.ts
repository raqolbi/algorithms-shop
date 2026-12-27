import { dice, shuffle } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";
import { insertionSort, mergeSort, type Compare } from "../src/sorting.ts";

let comparisons = 0;
const counting = (a: number, b: number) => {
  comparisons++;
  return a - b;
};
const count = (sort: (items: number[], compare: Compare<number>) => number[], items: number[]) => {
  comparisons = 0;
  sort(items, counting);
  return comparisons;
};

show(
  [1000, 2000, 4000, 8000, 16_000].map((items) => {
    const mixed = shuffle(Array.from({ length: items }, (_, i) => i), dice(7));
    return {
      items,
      "comparisons, insertion": count(insertionSort, mixed),
      "comparisons, merge": count(mergeSort, mixed),
      "ms, insertion": milliseconds(() => insertionSort(mixed, (a, b) => a - b), 3),
      "ms, merge": milliseconds(() => mergeSort(mixed, (a, b) => a - b)),
    };
  }),
);
