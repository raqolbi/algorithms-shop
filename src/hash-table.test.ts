import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { HashTable } from "./hash-table.ts";
import { products } from "./shop.ts";

test("finds every product by its barcode", () => {
  const table = new HashTable<string>(1024);
  for (const product of products) table.set(product.barcode, product.name);
  assert.equal(table.length, products.length);
  for (const product of products) assert.equal(table.get(product.barcode), product.name);
  assert.equal(table.get("8990000000000"), undefined);
});

test("does what a Map does, ten thousand times", () => {
  const roll = dice(5);
  const ours = new HashTable<number>(8);
  const real = new Map<string, number>();
  for (let i = 0; i < 10_000; i++) {
    const key = `product ${Math.floor(roll() * 300)}`;
    if (roll() < 0.5) {
      ours.set(key, i);
      real.set(key, i);
    }
    assert.equal(ours.get(key), real.get(key));
  }
  assert.equal(ours.length, real.size);
});
