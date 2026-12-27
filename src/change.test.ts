import assert from "node:assert/strict";
import { test } from "node:test";
import { byAsking, byRemembering, change, largestFirst, RUPIAH } from "./change.ts";

test("without notes of 1,000: 6,000 is three times 2,000", () => {
  assert.equal(largestFirst(6000, [5000, 2000]), undefined);
  assert.deepEqual(change(6000, [5000, 2000]), [2000, 2000, 2000]);
  assert.equal(change(3000, [5000, 2000]), undefined);
  assert.equal(change(6050, RUPIAH), undefined);
  assert.deepEqual(change(0, RUPIAH), []);
});

test("asking, remembering and the table agree", () => {
  for (let amount = 0; amount <= 20_000; amount += 1000) {
    const notes = [5000, 2000];
    const count = change(amount, notes)?.length ?? Infinity;
    assert.equal(byAsking(amount, notes), count);
    assert.equal(byRemembering(amount, notes), count);
  }
});

test("with all the notes of today, the largest first is always right up to 200,000", () => {
  for (let amount = 0; amount <= 200_000; amount += 100) {
    assert.equal(largestFirst(amount, RUPIAH)?.length, change(amount, RUPIAH)?.length, `${amount}`);
  }
});

test("but not with the note of 75,000", () => {
  const notes = [75_000, ...RUPIAH];
  assert.deepEqual(largestFirst(125_000, notes), [100_000, 20_000, 5000]);
  assert.deepEqual(change(125_000, notes), [75_000, 50_000]);
});
