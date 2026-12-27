import { dice } from "../src/dice.ts";
import { firstFew, Heap } from "../src/heap.ts";
import { milliseconds, show } from "../src/measure.ts";
import { customers, products } from "../src/shop.ts";

const year = customers(365);

console.log("The five products that run out first");
const perDay = new Map<string, number>();
for (const { lines } of year.slice(-30 * 180)) {
  for (const { barcode, count } of lines) perDay.set(barcode, (perDay.get(barcode) ?? 0) + count / 30);
}
const chance = dice(1);
const shelf = products.map(({ barcode, name }) => {
  const stock = 5 + Math.floor(chance() * 120);
  return { name, stock, "per day": perDay.get(barcode) ?? 0, "days left": stock / (perDay.get(barcode) ?? 0) };
});
show(firstFew(shelf, 5, (a, b) => a["days left"] - b["days left"]));

const largest = (a: { total: number }, b: { total: number }) => b.total - a.total;

console.log("\nThe ten largest receipts of the year, out of 65,700");
let comparisons = 0;
const counting = (a: { total: number }, b: { total: number }) => {
  comparisons++;
  return largest(a, b);
};
const count = (work: () => unknown) => {
  comparisons = 0;
  work();
  return comparisons;
};
show([
  { how: "sort everything", comparisons: count(() => year.toSorted(counting).slice(0, 10)), ms: milliseconds(() => year.toSorted(largest).slice(0, 10)) },
  { how: "a heap of ten", comparisons: count(() => firstFew(year, 10, counting)), ms: milliseconds(() => firstFew(year, 10, largest)) },
]);

// Every time: take the most urgent job, and put a new one in its place.
console.log("\n10,000 times: take the most urgent one, add a new one. In milliseconds");
type Job = { urgent: number };
const byUrgency = (a: Job, b: Job) => a.urgent - b.urgent;
show(
  [100, 1000, 10_000].map((waiting) => {
    const roll = dice(13);
    const jobs = Array.from({ length: waiting }, () => ({ urgent: roll() }));
    return {
      waiting,
      "look through everything": milliseconds(() => {
        const list = [...jobs];
        for (let i = 0; i < 10_000; i++) {
          let first = 0;
          for (let j = 1; j < list.length; j++) if (list[j].urgent < list[first].urgent) first = j;
          list[first] = { urgent: list[first].urgent + roll() };
        }
      }, 2),
      heap: milliseconds(() => {
        const heap = new Heap<Job>(byUrgency);
        for (const job of jobs) heap.add(job);
        for (let i = 0; i < 10_000; i++) {
          const job = heap.take();
          heap.add({ urgent: (job?.urgent ?? 0) + roll() });
        }
      }, 2),
    };
  }),
);