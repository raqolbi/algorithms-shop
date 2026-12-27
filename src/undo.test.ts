import assert from "node:assert/strict";
import { test } from "node:test";
import { chain, hasLoop, reverse, toArray } from "./chain.ts";
import { Undo } from "./undo.ts";

test("back and forth", () => {
  const basket = new Undo<string[]>([]);
  basket.change(["rice"]);
  basket.change(["rice", "tea"]);
  assert.equal(basket.undo(), true);
  assert.deepEqual(basket.now, ["rice"]);
  assert.equal(basket.redo(), true);
  assert.deepEqual(basket.now, ["rice", "tea"]);
  assert.equal(basket.redo(), false);
  basket.undo();
  basket.undo();
  assert.equal(basket.undo(), false);
  assert.deepEqual(basket.now, []);
});

test("a new change closes the way forward", () => {
  const price = new Undo(1000);
  price.change(1200);
  price.undo();
  price.change(1500);
  assert.equal(price.redo(), false);
  assert.equal(price.now, 1500);
});

test("turning a chain around", () => {
  assert.deepEqual(toArray(chain([1, 2, 3])), [1, 2, 3]);
  assert.deepEqual(toArray(reverse(chain([1, 2, 3]))), [3, 2, 1]);
  assert.equal(reverse(undefined), undefined);
});

test("a chain that bites its own tail", () => {
  const first = chain([1, 2, 3, 4, 5]);
  assert.equal(hasLoop(first), false);
  assert.equal(hasLoop(undefined), false);
  let last = first;
  while (last?.next) last = last.next;
  if (last) last.next = first?.next;
  assert.equal(hasLoop(first), true);
});
