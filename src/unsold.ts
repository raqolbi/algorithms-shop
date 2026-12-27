import type { Line, Product } from "./shop.ts";

export const steps = { taken: 0 };

// For each product: walk past the lines until you see it.
export function unsoldByWalking(products: Product[], lines: Line[]): Product[] {
  return products.filter((product) => {
    for (const line of lines) {
      steps.taken++;
      if (line.barcode === product.barcode) return false;
    }
    return true;
  });
}

// First write down what was sold, then look at each product once.
export function unsoldWithSet(products: Product[], lines: Line[]): Product[] {
  const sold = new Set<string>();
  for (const line of lines) {
    steps.taken++;
    sold.add(line.barcode);
  }
  return products.filter((product) => {
    steps.taken++;
    return !sold.has(product.barcode);
  });
}
