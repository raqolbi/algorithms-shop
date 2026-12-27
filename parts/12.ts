import { dice, shuffle } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";
import { Pages } from "../src/pages.ts";
import { firstWhere } from "../src/search.ts";
import { SearchTree } from "../src/search-tree.ts";
import { products } from "../src/shop.ts";

const barcodes = products.map(({ barcode }) => barcode);
const depthOf = (keys: string[]) => {
  const tree = new SearchTree<string, boolean>();
  for (const key of keys) tree.set(key, true);
  return tree.depth();
};
console.log("How deep is the tree with 800 barcodes?");
show([{ "best possible": Math.ceil(Math.log2(801)), "mixed up": depthOf(shuffle(barcodes, dice(12))), "in order": depthOf(barcodes.toSorted()) }]);

console.log("\nAdding keys one by one while everything stays in order, in milliseconds");
show(
  [1000, 10_000, 100_000, 1_000_000].map((keys) => {
    const mixed = shuffle(Array.from({ length: keys }, (_, i) => i), dice(12));
    return {
      keys,
      "sorted list": keys > 100_000 ? "not tried" : milliseconds(() => {
        const list: number[] = [];
        for (const key of mixed) list.splice(firstWhere(list.length, (i) => list[i] >= key), 0, key);
      }, 2).toFixed(1).padStart(11),
      "search tree": milliseconds(() => {
        const tree = new SearchTree<number, boolean>();
        for (const key of mixed) tree.set(key, true);
      }, 2),
      pages: milliseconds(() => {
        const pages = new Pages<number>();
        for (const key of mixed) pages.add(key);
      }, 2),
    };
  }),
);
