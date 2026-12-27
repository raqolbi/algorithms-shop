import { dice } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";
import { products } from "../src/shop.ts";
import { startingWith } from "../src/suggest.ts";
import { Trie } from "../src/trie.ts";

const memory = (make: () => unknown) => {
  globalThis.gc?.();
  const before = process.memoryUsage().heapUsed;
  const kept = make();
  globalThis.gc?.();
  const used = process.memoryUsage().heapUsed - before;
  return kept ? Math.round(used / 1024) : 0;
};

const roll = dice(14);
const shop = products.map(({ name }) => name.toLowerCase());
const letters = "aiueokstnmpr";
const many = Array.from({ length: 200_000 }, () => Array.from({ length: 5 + Math.floor(roll() * 10) }, () => letters[Math.floor(roll() * 12)]).join(""));

console.log("Ten suggestions, a thousand times over. Milliseconds for one, and kB of memory");
show(
  ([["the shop", shop, "ins"], ["200,000 words", many, "sap"]] as [string, string[], string][]).map(([list, words, start]) => {
    const sorted = words.toSorted();
    let trie = new Trie();
    const kB = memory(() => {
      trie = new Trie();
      for (const word of words) trie.add(word);
      return trie;
    });
    const thousand = (work: () => unknown) => milliseconds(() => {
      for (let i = 0; i < 1000; i++) work();
    }, 2) / 1000;
    return {
      list,
      words: words.length,
      "filter, ms": thousand(() => words.filter((word) => word.startsWith(start)).slice(0, 10)),
      "sorted list, ms": thousand(() => startingWith(sorted, start, 10)),
      "trie, ms": thousand(() => trie.startingWith(start, 10)),
      "trie, kB": kB,
    };
  }),
);
