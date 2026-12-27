import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { GrowingList } from "./growing-list.ts";

const contents = <T>(list: GrowingList<T>) => Array.from({ length: list.length }, (_, i) => list.at(i));

test("does what an array does, ten thousand times", () => {
  const roll = dice(2);
  const ours = new GrowingList<number>();
  const real: number[] = [];
  for (let i = 0; i < 10_000; i++) {
    const place = Math.floor(roll() * (real.length + 1));
    if (roll() < 0.5) {
      ours.push(i);
      real.push(i);
    } else if (roll() < 0.5) {
      ours.insert(place, i);
      real.splice(place, 0, i);
    } else if (place < real.length) {
      assert.equal(ours.remove(place), real.splice(place, 1)[0]);
    }
  }
  assert.deepEqual(contents(ours), real);
});

test("doubling copies less than one item per push", () => {
  const list = new GrowingList<number>();
  for (let i = 0; i < 1000; i++) list.push(i);
  assert.equal(list.copies, 1023);
  assert.equal(list.block.length, 1024);
});

test("outside the list there is nothing", () => {
  const list = new GrowingList<string>();
  list.push("rice");
  assert.equal(list.at(1), undefined);
  assert.equal(list.at(-1), undefined);
});
