import { bestProducts as better } from "../review/better.ts";
import { bestProducts as generated } from "../review/generated.ts";
import * as step from "../review/steps.ts";
import { milliseconds, show } from "../src/measure.ts";
import { customers, products } from "../src/shop.ts";

const year = customers(365);
show(better(year, products, "2026-12-01", "2027-01-01").slice(0, 3));

console.log();
show(
  [
    ["a day", "2026-01-02"],
    ["a week", "2026-01-08"],
    ["a month", "2026-02-01"],
    ["a quarter", "2026-04-01"],
    ["a year", "2027-01-01"],
  ].map(([period, to]) => ({
    period,
    "generated, ms": milliseconds(() => generated(year, products, "2026-01-01", to), 1),
    "better, ms": milliseconds(() => better(year, products, "2026-01-01", to), 3),
  })),
);

console.log("\nWhich of the four steps is it, for a whole year?");
const lines = step.togetherBetter(year);
const barcodes = step.uniqueBetter(lines);
const steps: [string, () => unknown, () => unknown][] = [
  ["put the lines together", () => step.together(year), () => step.togetherBetter(year)],
  ["find the unique barcodes", () => step.unique(lines), () => step.uniqueBetter(lines)],
  ["find the product", () => step.find(barcodes, products), () => step.findBetter(barcodes, products)],
  ["count per barcode", () => step.count(barcodes, lines), () => step.countBetter(barcodes, lines)],
];
show(steps.map(([name, slow, quick]) => ({ step: name, "generated, ms": milliseconds(slow, 1), "better, ms": milliseconds(quick, 3) })));
