import assert from "node:assert/strict";
import { test } from "node:test";
import { dice, shuffle } from "./dice.ts";
import { insertionSort, mergeSort, quickSort } from "./sorting.ts";

for (const [name, sort] of Object.entries({ insertionSort, mergeSort, quickSort })) {
  test(`${name}: the same as the real one`, () => {
    const roll = dice(7);
    for (let round = 0; round < 300; round++) {
      const items = Array.from({ length: Math.floor(roll() * 60) }, () => Math.floor(roll() * 40));
      const before = [...items];
      assert.deepEqual(sort(items, (a, b) => a - b), items.toSorted((a, b) => a - b));
      assert.deepEqual(items, before, "the list that went in stays as it was");
    }
  });
}

for (const [name, sort] of Object.entries({ insertionSort, mergeSort })) {
  test(`${name}: what is equal stays in order`, () => {
    const roll = dice(8);
    const items = Array.from({ length: 500 }, (_, number) => ({ number, price: Math.floor(roll() * 20) }));
    const sorted = sort(items, (a, b) => a.price - b.price);
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i].price === sorted[i - 1].price) assert.ok(sorted[i].number > sorted[i - 1].number);
    }
  });
}

test("quickSort: not slow on lists that are sorted, backwards, or all the same", () => {
  const items = Array.from({ length: 10_000 }, (_, i) => i);
  for (const list of [items, items.toReversed(), items.map(() => 1), shuffle(items, dice(9))]) {
    let comparisons = 0;
    quickSort(list, (a, b) => {
      comparisons++;
      return a - b;
    });
    assert.ok(comparisons < 300_000, `${comparisons}`);
  }
});
