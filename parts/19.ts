import { fillBox, type Order } from "../src/box.ts";
import { dice } from "../src/dice.ts";
import { milliseconds, show } from "../src/measure.ts";
import { products } from "../src/shop.ts";
import { didYouMean, distance } from "../src/typo.ts";

const orders: Order[] = [
  { name: "Wati, rice", kilos: 10, fee: 12_000 },
  { name: "Joko, water", kilos: 9, fee: 9000 },
  { name: "Clinic, soap", kilos: 6, fee: 8000 },
  { name: "School, snacks", kilos: 5, fee: 7000 },
  { name: "Mosque, tea", kilos: 4, fee: 5000 },
  { name: "Station, oil", kilos: 7, fee: 6000 },
];
const { fee, chosen } = fillBox(orders, 20);
console.log(`Best box: ${chosen.map(({ name }) => name).join(" + ")} = Rp ${fee.toLocaleString("en-US")}`);

console.log("\nMore orders, a box of 50 kilos");
const roll = dice(19);
show(
  [10, 20, 40, 100].map((count) => {
    const many = Array.from({ length: count }, (_, i) => ({ name: `${i}`, kilos: 1 + Math.floor(roll() * 12), fee: 1000 * (1 + Math.floor(roll() * 15)) }));
    return { orders: count, "all choices": count < 50 ? (2 ** count).toLocaleString("en-US") : `a ${(2n ** BigInt(count)).toString().length}-digit number`, "cells in the table": count * 51, ms: milliseconds(() => fillBox(many, 50)) };
  }),
);

const words = new Set(products.flatMap(({ name }) => name.toLowerCase().match(/[a-z]{3,}/g) ?? []));
console.log(`\n${words.size} different words in the shop`);
for (const typed of ["nodles", "shampo", "cofee", "detergen", "kecap"]) {
  console.log(`${typed}: ${didYouMean(typed, words).slice(0, 3).join(", ") || "(nothing)"}`);
}
console.log(`\nOne search: ${milliseconds(() => didYouMean("nodles", words)).toFixed(2)} ms, one distance: ${(milliseconds(() => {
  for (let i = 0; i < 1000; i++) distance("detergen", "detergent");
}) / 1000).toFixed(4)} ms`);
