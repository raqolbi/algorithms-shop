import { dice } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";
import { makeRoster, week } from "../src/roster.ts";
import { lengthOf, nearestFirst, shortestRound, untangle } from "../src/round.ts";
import { people, rules } from "../src/rules.ts";

const { roster, tries } = makeRoster(week, people, rules);
show([0, 1].map((part) => Object.fromEntries([["shift", part ? "evening" : "morning"], ...week.filter((_, i) => i % 2 === part).map(({ day }, i) => [day, roster?.[i * 2 + part] ?? "?"])])));
console.log(`Found after ${tries} tries. All rosters together: ${(3 ** 14).toLocaleString("en-US")}`);
const without = makeRoster(week, ["Lia", "Bimo"], rules);
console.log(`Without Sari: ${without.roster ?? "impossible"}, known after ${without.tries} tries.`);

const village = (places: number, seed: number) => {
  const roll = dice(seed);
  const homes = Array.from({ length: places }, () => [roll() * 20, roll() * 20]);
  return homes.map(([x, y]) => homes.map(([u, v]) => Math.hypot(x - u, y - v)));
};

console.log("\nThe shortest round past a number of customers");
show(
  [6, 8, 10, 12].map((customers) => {
    const minutes = village(customers + 1, 17);
    const best = shortestRound(minutes);
    return {
      customers,
      "all, steps": customers > 10 ? "not tried" : shortestRound(minutes, false).steps.toLocaleString("en-US").padStart(10),
      "turning back, steps": best.steps,
      ms: milliseconds(() => shortestRound(minutes), 1),
    };
  }),
);

console.log("\nGood enough? A hundred villages with ten customers");
const extra = { nearest: [] as number[], untangled: [] as number[] };
for (let seed = 1; seed <= 100; seed++) {
  const minutes = village(11, seed);
  const best = lengthOf(shortestRound(minutes).round, minutes);
  const near = nearestFirst(minutes);
  extra.nearest.push(lengthOf(near, minutes) / best - 1);
  extra.untangled.push(lengthOf(untangle(near, minutes), minutes) / best - 1);
}
const percent = (n: number) => `${(n * 100).toFixed(1)}%`;
show(
  Object.entries(extra).map(([how, longer]) => ({
    how,
    "longer, on average": percent(longer.reduce((a, b) => a + b) / longer.length),
    worst: percent(Math.max(...longer)),
    "exactly the shortest": longer.filter((x) => x < 1e-9).length,
  })),
);
const hundred = village(101, 1);
console.log(`\nA hundred customers, nearest first and untangled: ${milliseconds(() => untangle(nearestFirst(hundred), hundred), 2).toFixed(0)} ms`);
