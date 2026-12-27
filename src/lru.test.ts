import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { LruCache, SmallLru } from "./lru.ts";

for (const [name, make] of [["LruCache", (n: number) => new LruCache<string, number>(n)], ["SmallLru", (n: number) => new SmallLru<string, number>(n)]] as const) {
  test(`${name}: what is used stays, what is not used goes`, () => {
    const cache = make(3);
    cache.set("rice", 1);
    cache.set("tea", 2);
    cache.set("soap", 3);
    assert.equal(cache.get("rice"), 1);
    cache.set("milk", 4);
    assert.equal(cache.get("tea"), undefined);
    assert.deepEqual(cache.keys(), ["milk", "rice", "soap"]);
    cache.set("soap", 5);
    assert.deepEqual(cache.keys(), ["soap", "milk", "rice"]);
    assert.equal(cache.get("soap"), 5);
  });
}

test("both do exactly the same, ten thousand times", () => {
  const roll = dice(20);
  const one = new LruCache<number, number>(20);
  const other = new SmallLru<number, number>(20);
  for (let i = 0; i < 10_000; i++) {
    const key = Math.floor(roll() * 40);
    if (roll() < 0.5) {
      one.set(key, i);
      other.set(key, i);
    } else {
      assert.equal(one.get(key), other.get(key));
    }
    assert.deepEqual(one.keys(), other.keys());
  }
});

test("throwing one out by hand", () => {
  const cache = new LruCache<string, number>(2);
  cache.set("a", 1);
  cache.set("b", 2);
  cache.delete("a");
  cache.delete("nothing");
  cache.set("c", 3);
  assert.deepEqual(cache.keys(), ["c", "b"]);
  cache.delete("b");
  cache.delete("c");
  assert.deepEqual(cache.keys(), []);
  cache.set("d", 4);
  assert.deepEqual(cache.keys(), ["d"]);
});
