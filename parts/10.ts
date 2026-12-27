import { milliseconds, show } from "../src/measure.ts";
import { between, firstWhere } from "../src/search.ts";
import { customers } from "../src/shop.ts";

const year = customers(365);
const from = "2026-03-14";
const to = "2026-03-21";

let looks = 0;
const time = (receipt: (typeof year)[number]) => {
  looks++;
  return receipt.time;
};
const week = between(year, from, to, time);
console.log(`${year.length.toLocaleString("en-US")} receipts, ${week.length.toLocaleString("en-US")} of them from ${from} up to ${to}.`);
console.log(`Found with ${looks} looks. First: ${week[0].time}, last: ${week.at(-1)?.time}\n`);

show([
  {
    "filter, ms": milliseconds(() => year.filter((receipt) => receipt.time >= from && receipt.time < to)),
    "between, ms": milliseconds(() => between(year, from, to, (receipt) => receipt.time)),
  },
]);

console.log("\nHow many looks does one search take?");
show(
  [800, 65_700, 1_000_000, 1_000_000_000].map((items) => {
    let count = 0;
    firstWhere(items, () => {
      count++;
      return false;
    });
    return { items, looks: count };
  }),
);
