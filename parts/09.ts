import { dice, shuffle } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";
import { mergeSort, quickSort } from "../src/sorting.ts";

let comparisons = 0;
const counting = (a: number, b: number) => {
  comparisons++;
  return a - b;
};

const neat = Array.from({ length: 4000 }, (_, i) => i);
const lists: [string, number[]][] = [
  ["mixed up", shuffle(neat, dice(7))],
  ["already sorted", neat],
  ["backwards", neat.toReversed()],
  ["ten different prices", neat.map((n) => (n * 7) % 10)],
];
console.log("Comparisons for 4,000 items");
show(
  lists.map(([list, items]) => {
    const count = (work: () => unknown) => {
      comparisons = 0;
      work();
      return comparisons;
    };
    return {
      list,
      "quick, first": count(() => quickSort(items, counting, (from) => from)),
      "quick, middle": count(() => quickSort(items, counting)),
      merge: count(() => mergeSort(items, counting)),
      "built in": count(() => items.toSorted(counting)),
    };
  }),
);

console.log("\nMilliseconds, all mixed up");
show(
  [1000, 10_000, 100_000, 1_000_000].map((items) => {
    const mixed = shuffle(Array.from({ length: items }, (_, i) => i), dice(7));
    const order = (a: number, b: number) => a - b;
    return {
      items,
      merge: milliseconds(() => mergeSort(mixed, order), 3),
      quick: milliseconds(() => quickSort(mixed, order), 3),
      "built in": milliseconds(() => mixed.toSorted(order), 3),
      "numbers only": milliseconds(() => new Float64Array(mixed).sort(), 3),
    };
  }),
);
