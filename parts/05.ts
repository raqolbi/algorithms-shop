import { hash } from "../src/hash.ts";
import { HashTable } from "../src/hash-table.ts";
import { show } from "../src/measure.ts";
import { products } from "../src/shop.ts";

show(
  products.slice(0, 5).map(({ barcode }) => {
    const number = hash(barcode);
    return { barcode, number, "drawer of 1,024": number % 1024 };
  }),
);

const table = new HashTable<string>({ drawers: 1024 });
for (const product of products) table.set(product.barcode, product.name);

console.log(`\n${products.length} products in ${table.drawers.length} drawers`);
const longest = Math.max(...table.drawers.map((drawer) => drawer.length));
show(
  Array.from({ length: longest + 1 }, (_, inside) => ({
    "products inside": inside,
    drawers: table.drawers.filter((drawer) => drawer.length === inside).length,
  })),
);

table.looks = 0;
for (const product of products) table.get(product.barcode);
console.log(`\nLooks per scan, in the table: ${table.looks / products.length}`);
console.log(`Looks per scan, from the start of a list: ${(products.length + 1) / 2}`);
