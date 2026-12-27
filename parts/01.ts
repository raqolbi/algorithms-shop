import { milliseconds, show } from "../src/measure.ts";
import { customers, products } from "../src/shop.ts";
import { steps, unsoldByWalking, unsoldWithSet } from "../src/unsold.ts";

const year = customers(365);

console.log("How many steps, and how many milliseconds?");
show(
  [1, 7, 30, 365].map((days) => {
    const lines = year.slice(0, days * 180).flatMap((receipt) => receipt.lines);
    const count = (work: typeof unsoldByWalking) => {
      steps.taken = 0;
      const { length } = work(products, lines);
      return { unsold: length, steps: steps.taken, ms: milliseconds(() => work(products, lines)) };
    };
    const walking = count(unsoldByWalking);
    const set = count(unsoldWithSet);
    return { days, lines: lines.length, unsold: walking.unsold, walking: walking.steps, set: set.steps, "walking, ms": walking.ms, "set, ms": set.ms };
  }),
);
