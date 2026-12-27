import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { firstFew, Heap } from "./heap.ts";

const byNumber = (a: number, b: number) => a - b;

test("always gives the smallest one, with everything mixed up", () => {
  const roll = dice(13);
  const heap = new Heap<number>(byNumber);
  let real: number[] = [];
  for (let i = 0; i < 5000; i++) {
    if (roll() < 0.6) {
      const item = Math.floor(roll() * 100);
      heap.add(item);
      real.push(item);
    } else {
      real.sort(byNumber);
      assert.equal(heap.take(), real.shift());
    }
    assert.equal(heap.length, real.length);
    assert.equal(heap.peek(), real.length ? Math.min(...real) : undefined);
  }
});

test("the first few are the same as sorting everything", () => {
  const roll = dice(14);
  for (let round = 0; round < 200; round++) {
    const items = Array.from({ length: Math.floor(roll() * 80) }, () => Math.floor(roll() * 50));
    assert.deepEqual(firstFew(items, 10, byNumber), items.toSorted(byNumber).slice(0, 10));
  }
});
