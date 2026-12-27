import { firstWhere } from "./search.ts";

// The same question to a sorted list: find the first one, and read on as long as it fits.
export function startingWith(sorted: string[], start: string, count: number): string[] {
  const first = firstWhere(sorted.length, (i) => sorted[i] >= start);
  const found: string[] = [];
  for (let i = first; found.length < count && sorted[i]?.startsWith(start); i++) found.push(sorted[i]);
  return found;
}
