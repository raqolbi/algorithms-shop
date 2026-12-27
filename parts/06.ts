import { hash } from "../src/hash.ts";
import { HashTable } from "../src/hash-table.ts";
import { milliseconds, show } from "../src/measure.ts";
import { products } from "../src/shop.ts";

const looks = (table: HashTable<string>) => {
  for (const product of products) table.set(product.barcode, product.name);
  table.looks = 0;
  for (const product of products) table.get(product.barcode);
  return table.looks / products.length;
};

console.log("800 products in a table that never grows");
show(
  [1024, 512, 128, 32, 8, 1].map((drawers) => {
    const table = new HashTable<string>({ drawers, fullest: Infinity });
    return { drawers, "items per drawer": products.length / drawers, "looks per scan": looks(table) };
  }),
);

function withoutTheFold(text: string): number {
  let number = 2166136261;
  for (let i = 0; i < text.length; i++) number = Math.imul(number ^ text.charCodeAt(i), 16777619);
  return number >>> 0;
}

console.log("\nFour recipes, each with 1,024 drawers");
const recipes: [string, (key: string) => number][] = [
  ["ours", hash],
  ["ours, without the last line", withoutTheFold],
  ["the first seven digits", (key) => Number(key.slice(0, 7))],
  ["the length of the text", (key) => key.length],
];
show(
  recipes.map(([recipe, number]) => {
    const table = new HashTable<string>({ drawers: 1024, hash: number });
    const average = looks(table);
    return { recipe, "drawers used": table.drawers.filter((drawer) => drawer.length).length, "looks per scan": average };
  }),
);

console.log("\nPutting in a hundred thousand keys, in milliseconds");
const keys = Array.from({ length: 100_000 }, (_, i) => `receipt ${i}`);
show([
  {
    ours: milliseconds(() => {
      const table = new HashTable<number>();
      for (const key of keys) table.set(key, 1);
    }),
    Map: milliseconds(() => {
      const table = new Map<string, number>();
      for (const key of keys) table.set(key, 1);
    }),
  },
]);
