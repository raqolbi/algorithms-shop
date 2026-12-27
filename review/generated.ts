// An example of what you get when you ask for "a function that reports the ten best products of a period".
// It passes the type check, and the answer is right. Part 22 is about what is wrong with it. Do not use it.
import type { Line, Product, Receipt } from "../src/shop.ts";

export type Best = { name: string; sold: number; revenue: number };

export function bestProducts(receipts: Receipt[], products: Product[], from: string, to: string): Best[] {
  // Only the receipts of this period
  const inPeriod = receipts.filter((receipt) => receipt.time >= from && receipt.time < to);

  // Put all lines together
  const lines = inPeriod.reduce((all, receipt) => [...all, ...receipt.lines], [] as Line[]);

  // Find the unique barcodes
  const barcodes = lines.map((line) => line.barcode).filter((barcode, index, all) => all.indexOf(barcode) === index);

  // Calculate the totals
  const totals = barcodes.map((barcode) => {
    const product = products.find((product) => product.barcode === barcode)!;
    const sold = lines.filter((line) => line.barcode === barcode).reduce((sum, line) => sum + line.count, 0);
    return { name: product.name, sold, revenue: sold * product.price };
  });

  // Sort by revenue and take the top ten
  return totals.sort((a, b) => b.revenue - a.revenue).slice(0, 10);
}
