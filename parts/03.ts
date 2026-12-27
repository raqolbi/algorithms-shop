import type { Link } from "../src/chain.ts";
import { dice, shuffle } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";

// The boxes are made in one go, and then tied together in the order that you give.
function tie(order: number[]): Link<number> {
  const boxes: Link<number>[] = order.map((_, value) => ({ value, next: undefined }));
  for (let i = 0; i < order.length - 1; i++) boxes[order[i]].next = boxes[order[i + 1]];
  return boxes[order[0]];
}

const sumArray = (items: number[]) => {
  let sum = 0;
  for (let i = 0; i < items.length; i++) sum += items[i];
  return sum;
};
const sumChain = (link: Link<number> | undefined) => {
  let sum = 0;
  for (; link; link = link.next) sum += link.value;
  return sum;
};

console.log("Adding everything up, in milliseconds");
show(
  [100_000, 1_000_000].map((items) => {
    const list = Array.from({ length: items }, (_, i) => i);
    const neat = tie(list);
    const messy = tie(shuffle(list, dice(3)));
    return {
      items,
      array: milliseconds(() => sumArray(list), 20),
      "chain, in order": milliseconds(() => sumChain(neat), 20),
      "chain, all over the place": milliseconds(() => sumChain(messy), 20),
    };
  }),
);
