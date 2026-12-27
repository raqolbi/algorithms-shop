import assert from "node:assert/strict";
import { test } from "node:test";
import { fillBox, type Order } from "./box.ts";
import { dice } from "./dice.ts";
import { didYouMean, distance } from "./typo.ts";

test("the box: the same as trying everything", () => {
  const roll = dice(19);
  for (let round = 0; round < 100; round++) {
    const orders: Order[] = Array.from({ length: 9 }, (_, i) => ({ name: `${i}`, kilos: 1 + Math.floor(roll() * 9), fee: 1000 * (1 + Math.floor(roll() * 20)) }));
    let best = 0;
    for (let choice = 0; choice < 2 ** orders.length; choice++) {
      const chosen = orders.filter((_, i) => choice & (1 << i));
      const kilos = chosen.reduce((sum, order) => sum + order.kilos, 0);
      if (kilos <= 20) best = Math.max(best, chosen.reduce((sum, order) => sum + order.fee, 0));
    }
    const { fee, chosen } = fillBox(orders, 20);
    assert.equal(fee, best);
    assert.equal(chosen.reduce((sum, order) => sum + order.fee, 0), best);
    assert.ok(chosen.reduce((sum, order) => sum + order.kilos, 0) <= 20);
  }
});

test("letters away", () => {
  assert.equal(distance("", "tea"), 3);
  assert.equal(distance("noodles", "noodles"), 0);
  assert.equal(distance("nodles", "noodles"), 1);
  assert.equal(distance("shampo", "shampoo"), 1);
  assert.equal(distance("coffe", "toffee"), 2);
  assert.equal(distance("kitten", "sitting"), 3);
});

test("did you mean", () => {
  assert.deepEqual(didYouMean("nodles", ["needles", "noodles", "rice"]), ["noodles", "needles"]);
  assert.deepEqual(didYouMean("tee", ["rice", "tree", "tea"]), ["tree", "tea"]);
  assert.deepEqual(didYouMean("xyz", ["rice", "tea"], 1), []);
});
