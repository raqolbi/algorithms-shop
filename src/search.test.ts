import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { between, firstWhere } from "./search.ts";

test("every length, and every place where it can turn", () => {
  for (let length = 0; length <= 40; length++) {
    for (let turn = 0; turn <= length; turn++) {
      let looks = 0;
      const place = firstWhere(length, (i) => {
        looks++;
        assert.ok(i >= 0 && i < length);
        return i >= turn;
      });
      assert.equal(place, turn);
      assert.ok(looks <= 6);
    }
  }
});

test("between: the same as a filter", () => {
  const roll = dice(10);
  const items = Array.from({ length: 400 }, () => Math.floor(roll() * 100)).sort((a, b) => a - b);
  for (let round = 0; round < 500; round++) {
    const from = Math.floor(roll() * 110) - 5;
    const to = from + Math.floor(roll() * 30);
    assert.deepEqual(between(items, from, to, (n) => n), items.filter((n) => n >= from && n < to));
  }
});
