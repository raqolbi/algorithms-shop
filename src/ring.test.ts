import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { LastFew, Ring } from "./ring.ts";

test("does what push and shift do, twenty thousand times", () => {
  const roll = dice(4);
  const ours = new Ring<number>(2);
  const real: number[] = [];
  for (let i = 0; i < 20_000; i++) {
    if (roll() < 0.51) {
      ours.add(i);
      real.push(i);
    } else {
      assert.equal(ours.take(), real.shift());
    }
    assert.equal(ours.length, real.length);
  }
  while (real.length) assert.equal(ours.take(), real.shift());
  assert.equal(ours.take(), undefined);
});

test("the last three", () => {
  const log = new LastFew<string>(3);
  assert.deepEqual(log.toArray(), []);
  for (const line of ["a", "b"]) log.add(line);
  assert.deepEqual(log.toArray(), ["a", "b"]);
  for (const line of ["c", "d", "e"]) log.add(line);
  assert.deepEqual(log.toArray(), ["c", "d", "e"]);
});
