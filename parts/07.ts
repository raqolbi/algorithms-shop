import { dice, shuffle } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";
import { insertionSort } from "../src/sorting.ts";

let comparisons = 0;
const counting = (a: number, b: number) => {
  comparisons++;
  return a - b;
};
const count = (items: number[]) => {
  comparisons = 0;
  insertionSort(items, counting);
  return comparisons;
};

show(
  [1000, 2000, 4000, 8000].map((items) => {
    const neat = Array.from({ length: items }, (_, i) => i);
    const almost = [...neat.slice(0, -10), ...shuffle(neat, dice(7)).slice(0, 10)];
    const mixed = shuffle(neat, dice(7));
    return {
      items,
      "already sorted": count(neat),
      "ten new ones at the end": count(almost),
      "all mixed up": count(mixed),
      backwards: count(neat.toReversed()),
      "ms, mixed up": milliseconds(() => insertionSort(mixed, (a, b) => a - b), 3),
    };
  }),
);
