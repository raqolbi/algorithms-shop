import { firstFew } from "../src/heap.ts";
import { between } from "../src/search.ts";
import type { Product, Receipt } from "../src/shop.ts";
import type { Best } from "./generated.ts";

// The receipts have to be sorted by time, as they come out of the till.
export function bestProducts(receipts: Receipt[], products: Product[], from: string, to: string): Best[] {
  const count = new Map<string, number>();
  for (const { lines } of between(receipts, from, to, ({ time }) => time)) {
    for (const line of lines) count.set(line.barcode, (count.get(line.barcode) ?? 0) + line.count);
  }

  const totals: Best[] = [];
  for (const { barcode, name, price } of products) {
    const sold = count.get(barcode);
    if (sold !== undefined) totals.push({ name, sold, revenue: sold * price });
  }
  return firstFew(totals, 10, (a, b) => b.revenue - a.revenue);
}
