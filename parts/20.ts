import { dice } from "../src/dice.ts";
import { LruCache, SmallLru } from "../src/lru.ts";
import { milliseconds, show } from "../src/measure.ts";
import { customers, products } from "../src/shop.ts";

const scans = customers(30).flatMap(({ lines }) => lines.map(({ barcode }) => barcode));
console.log(`${scans.length.toLocaleString("en-US")} scans in a month, ${products.length} products`);

const percent = (hits: number, all: number) => `${((hits / all) * 100).toFixed(0)}%`.padStart(5);

function lru(room: number, keys: string[]): number {
  const cache = new LruCache<string, true>(room);
  for (const key of keys) if (!cache.get(key)) cache.set(key, true);
  return cache.hits;
}
function oldestOut(room: number, keys: string[]): number {
  const cache = new Set<string>();
  let hits = 0;
  for (const key of keys) {
    if (cache.has(key)) {
      hits++;
      continue;
    }
    if (cache.size === room) for (const first of cache) { cache.delete(first); break; }
    cache.add(key);
  }
  return hits;
}
function anyoneOut(room: number, keys: string[]): number {
  const roll = dice(20);
  const cache: string[] = [];
  let hits = 0;
  for (const key of keys) {
    if (cache.includes(key)) hits++;
    else if (cache.length < room) cache.push(key);
    else cache[Math.floor(roll() * room)] = key;
  }
  return hits;
}

console.log("How often is the photo already there?");
show(
  [10, 50, 100, 200, 400].map((room) => ({
    "photos kept": room,
    "longest unused goes": percent(lru(room, scans), scans.length),
    "first in goes": percent(oldestOut(room, scans), scans.length),
    "any one goes": percent(anyoneOut(room, scans), scans.length),
  })),
);

// Every night somebody makes a list of all products, in order.
const withList = customers(30).flatMap(({ lines, number }) => [...lines.map(({ barcode }) => barcode), ...(number % 180 === 0 ? products.map(({ barcode }) => barcode) : [])]);
const around = Array.from({ length: 20_000 }, (_, i) => `${i % 101}`);
console.log(`\n100 photos kept, and every night a list of all products: ${percent(lru(100, withList), withList.length).trim()}`);
console.log(`101 photos in turn, with room for 100: ${percent(lru(100, around), around.length).trim()}`);

const keys = Array.from({ length: 200_000 }, (_, i) => (i * 7919) % 5000);
const run = (cache: LruCache<number, number> | SmallLru<number, number>) => {
  for (const key of keys) if (cache.get(key) === undefined) cache.set(key, key);
};
console.log(`\n200,000 times: by hand ${milliseconds(() => run(new LruCache(1000))).toFixed(0)} ms, with a Map only ${milliseconds(() => run(new SmallLru(1000))).toFixed(0)} ms`);
