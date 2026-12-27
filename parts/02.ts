import { GrowingList } from "../src/growing-list.ts";
import { milliseconds, show } from "../src/measure.ts";

console.log("How many items are copied while the list grows?");
const copies = (n: number, nextSize?: (size: number) => number) => {
  const list = new GrowingList<number>(nextSize);
  for (let i = 0; i < n; i++) list.push(i);
  return list.copies;
};
show(
  [1000, 2000, 4000, 8000].map((pushes) => ({
    pushes,
    "one place more": copies(pushes, (size) => size + 1),
    "a hundred more": copies(pushes, (size) => size + 100),
    "twice as many": copies(pushes),
  })),
);

console.log("\nThe same thing with real arrays, in milliseconds");
show(
  [1000, 4000, 16000, 64000].map((items) => ({
    items,
    push: milliseconds(() => {
      const list: number[] = [];
      for (let i = 0; i < items; i++) list.push(i);
    }),
    "[...list, item]": milliseconds(() => {
      let list: number[] = [];
      for (let i = 0; i < items; i++) list = [...list, i];
    }, 1),
    unshift: milliseconds(() => {
      const list: number[] = [];
      for (let i = 0; i < items; i++) list.unshift(i);
    }, 2),
  })),
);
