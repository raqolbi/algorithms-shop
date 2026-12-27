import assert from "node:assert/strict";
import { test } from "node:test";
import { customers, products } from "../src/shop.ts";
import { bestProducts as better } from "./better.ts";
import { bestProducts as generated } from "./generated.ts";
import * as step from "./steps.ts";

test("faster, and still the same answer", () => {
  const receipts = customers(31);
  for (const [from, to] of [["2026-01-01", "2026-01-02"], ["2026-01-05", "2026-01-12"], ["2026-01-30", "2026-03-01"], ["2027-01-01", "2027-02-01"]]) {
    const revenue = (report: typeof better) => report(receipts, products, from, to).map(({ revenue }) => revenue);
    assert.deepEqual(revenue(better), revenue(generated));
  }
});

test("each step on its own gives the same as before", () => {
  const receipts = customers(3);
  const lines = step.together(receipts);
  assert.deepEqual(step.togetherBetter(receipts), lines);
  const barcodes = step.unique(lines);
  assert.deepEqual(step.uniqueBetter(lines), barcodes);
  assert.deepEqual(step.findBetter(barcodes, products), step.find(barcodes, products));
  assert.deepEqual(step.countBetter(barcodes, lines), step.count(barcodes, lines));
});
