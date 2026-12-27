import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { Pages } from "./pages.ts";
import { SearchTree } from "./search-tree.ts";

test("SearchTree: what goes in comes out, in order", () => {
  const roll = dice(12);
  const tree = new SearchTree<number, string>();
  const real = new Map<number, string>();
  for (let i = 0; i < 5000; i++) {
    const key = Math.floor(roll() * 3000);
    tree.set(key, `${i}`);
    real.set(key, `${i}`);
  }
  assert.equal(tree.length, real.size);
  assert.deepEqual(tree.keys(), [...real.keys()].sort((a, b) => a - b));
  for (let key = -5; key < 3005; key++) assert.equal(tree.get(key), real.get(key));
});

test("SearchTree: sorted input makes a chain", () => {
  const tree = new SearchTree<number, number>();
  assert.equal(tree.depth(), 0);
  for (let i = 0; i < 500; i++) tree.set(i, i);
  assert.equal(tree.depth(), 500);
});

test("Pages: the same as a sorted set, and no page too full", () => {
  const roll = dice(13);
  const pages = new Pages<number>(10);
  const real = new Set<number>();
  for (let i = 0; i < 5000; i++) {
    const key = Math.floor(roll() * 3000);
    pages.add(key);
    real.add(key);
  }
  assert.deepEqual(pages.keys(), [...real].sort((a, b) => a - b));
  for (let key = -5; key < 3005; key++) assert.equal(pages.has(key), real.has(key));
  assert.ok(pages.pages.every((page) => page.length > 0 && page.length <= 10));
});
