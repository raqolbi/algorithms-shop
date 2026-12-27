import assert from "node:assert/strict";
import { test } from "node:test";
import { categories } from "./categories.ts";
import { products } from "./shop.ts";
import { buildTree, byLevel, deepFirst, lostRows, totalOf } from "./tree.ts";

const top = buildTree(categories);

test("everybody is in the tree exactly once", () => {
  const deep: number[] = [];
  for (const node of top) deepFirst(node, ({ id }) => deep.push(id));
  const wide: number[] = [];
  byLevel(top, ({ id }) => wide.push(id));
  const all = categories.map(({ id }) => id);
  assert.deepEqual(deep.toSorted((a, b) => a - b), all);
  assert.deepEqual(wide.toSorted((a, b) => a - b), all);
  assert.deepEqual(wide.slice(0, 4), [1, 2, 3, 4]);
});

test("the four totals add up to all products", () => {
  const own = ({ name }: { name: string }) => products.filter(({ kind }) => kind === name).length;
  assert.deepEqual(top.map((node) => totalOf(node, own)), [360, 160, 160, 120]);
});

test("rows that hang nowhere are found", () => {
  assert.deepEqual(lostRows(categories), []);
  const broken = categories.map((row) => (row.id === 5 ? { ...row, parent: 6 } : row));
  assert.deepEqual(lostRows(broken).map(({ id }) => id), [5, 6, 7]);
  assert.deepEqual(lostRows([{ id: 1, name: "Food" }, { id: 2, name: "Tea", parent: 9 }]).map(({ id }) => id), [2]);
});
