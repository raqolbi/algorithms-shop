import assert from "node:assert/strict";
import { test } from "node:test";
import { products } from "./shop.ts";
import { startingWith } from "./suggest.ts";
import { Trie } from "./trie.ts";

const names = products.map(({ name }) => name.toLowerCase()).sort();
const trie = new Trie();
for (const name of names) trie.add(name);

test("the trie and the sorted list agree with a filter", () => {
  for (const start of ["", "i", "in", "instant noodles, s", "soap", "so", "zzz", "rice, white, 1 kg", "é"]) {
    const filtered = names.filter((name) => name.startsWith(start));
    assert.deepEqual(startingWith(names, start, 10), filtered.slice(0, 10), start);
    assert.deepEqual(trie.startingWith(start, 1000).sort(), filtered, start);
  }
});

test("a letter that takes two places stays whole", () => {
  const signs = new Trie();
  signs.add("🍜 soup");
  assert.deepEqual(signs.startingWith("🍜", 5), ["🍜 soup"]);
  assert.equal(signs.branches, 6);
});
