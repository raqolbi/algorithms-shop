import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { HashTable } from "./hash-table.ts";
import { products } from "./shop.ts";

test("finds every product by its barcode, also after growing", () => {
  const table = new HashTable<string>();
  for (const product of products) table.set(product.barcode, product.name);
  assert.equal(table.length, products.length);
  assert.equal(table.drawers.length, 1024);
  for (const product of products) assert.equal(table.get(product.barcode), product.name);
  assert.equal(table.get("8990000000000"), undefined);
});

test("does what a Map does, twenty thousand times", () => {
  const roll = dice(6);
  const ours = new HashTable<number>({ drawers: 2 });
  const real = new Map<string, number>();
  for (let i = 0; i < 20_000; i++) {
    const key = `product ${Math.floor(roll() * 300)}`;
    if (roll() < 0.4) {
      ours.set(key, i);
      real.set(key, i);
    } else if (roll() < 0.3) {
      assert.equal(ours.delete(key), real.delete(key));
    }
    assert.equal(ours.get(key), real.get(key));
    assert.equal(ours.length, real.size);
  }
});
