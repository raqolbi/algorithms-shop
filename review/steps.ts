import type { Line, Product, Receipt } from "../src/shop.ts";

// The four steps of generated.ts, each next to another way to do the same. Which one is worth repairing?
export function together(receipts: Receipt[]): Line[] {
  return receipts.reduce((all, receipt) => [...all, ...receipt.lines], [] as Line[]);
}
export function togetherBetter(receipts: Receipt[]): Line[] {
  return receipts.flatMap(({ lines }) => lines);
}

export function unique(lines: Line[]): string[] {
  return lines.map((line) => line.barcode).filter((barcode, index, all) => all.indexOf(barcode) === index);
}
export function uniqueBetter(lines: Line[]): string[] {
  return [...new Set(lines.map(({ barcode }) => barcode))];
}

export function find(barcodes: string[], products: Product[]): (Product | undefined)[] {
  return barcodes.map((barcode) => products.find((product) => product.barcode === barcode));
}
export function findBetter(barcodes: string[], products: Product[]): (Product | undefined)[] {
  const known = new Map(products.map((product) => [product.barcode, product]));
  return barcodes.map((barcode) => known.get(barcode));
}

export function count(barcodes: string[], lines: Line[]): number[] {
  return barcodes.map((barcode) => lines.filter((line) => line.barcode === barcode).reduce((sum, line) => sum + line.count, 0));
}
export function countBetter(barcodes: string[], lines: Line[]): number[] {
  const sold = new Map<string, number>();
  for (const line of lines) sold.set(line.barcode, (sold.get(line.barcode) ?? 0) + line.count);
  return barcodes.map((barcode) => sold.get(barcode) ?? 0);
}
