import { byAsking, byRemembering, calls, change, largestFirst, RUPIAH } from "../src/change.ts";
import { show } from "../src/measure.ts";

const count = (work: () => unknown) => {
  calls.made = 0;
  work();
  return calls.made;
};

console.log("How many questions are asked, with notes of 5,000, 2,000 and 1,000?");
show(
  [10_000, 15_000, 20_000, 25_000, 30_000].map((amount) => ({
    amount,
    "asking again": count(() => byAsking(amount, [5000, 2000, 1000])),
    remembering: count(() => byRemembering(amount, [5000, 2000, 1000])),
  })),
);

console.log("\nWhere does the largest first go wrong, up to 200,000?");
const drawers: [string, number[]][] = [
  ["all notes and coins", RUPIAH],
  ["with the 75,000 note", [75_000, ...RUPIAH]],
  ["no 1,000 and no coins", RUPIAH.slice(0, 6)],
];
for (const [name, notes] of drawers) {
  let worse = 0;
  let stuck = 0;
  let amounts = 0;
  for (let amount = 1000; amount <= 200_000; amount += 1000) {
    const best = change(amount, notes)?.length;
    if (best === undefined) continue;
    amounts++;
    const quick = largestFirst(amount, notes)?.length;
    if (quick === undefined) stuck++;
    else if (quick > best) worse++;
  }
  console.log(`${name}: of ${amounts} amounts, ${worse} times too many notes and ${stuck} times stuck`);
}
