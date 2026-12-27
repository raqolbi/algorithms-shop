import assert from "node:assert/strict";
import { test } from "node:test";
import { BloomFilter } from "./bloom.ts";

test("never says no to something that it has seen", () => {
  const filter = new BloomFilter(5000);
  for (let i = 0; i < 5000; i++) filter.add(`voucher ${i}`);
  for (let i = 0; i < 5000; i++) assert.ok(filter.mayHave(`voucher ${i}`));
});

test("is wrong about one time in a hundred", () => {
  const filter = new BloomFilter(5000);
  for (let i = 0; i < 5000; i++) filter.add(`voucher ${i}`);
  let wrong = 0;
  for (let i = 0; i < 100_000; i++) if (filter.mayHave(`stranger ${i}`)) wrong++;
  assert.ok(wrong > 500 && wrong < 1500, `${wrong}`);
  assert.equal(filter.bytes, 6252);
});

test("an empty one has seen nothing", () => {
  assert.equal(new BloomFilter(10).mayHave("anything"), false);
});
