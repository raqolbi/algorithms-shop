import { milliseconds, show } from "../src/measure.ts";
import { Ring } from "../src/ring.ts";

console.log("Fill a queue and empty it again, in milliseconds");
show(
  [1000, 10_000, 50_000, 100_000, 200_000].map((waiting) => ({
    waiting,
    "push and shift": milliseconds(() => {
      const queue: number[] = [];
      for (let i = 0; i < waiting; i++) queue.push(i);
      while (queue.length) queue.shift();
    }, 2),
    ring: milliseconds(() => {
      const queue = new Ring<number>();
      for (let i = 0; i < waiting; i++) queue.add(i);
      while (queue.length) queue.take();
    }, 5),
  })),
);
