// How many milliseconds something takes: the fastest of a few tries.
// Everything else that your computer is doing can only make it slower, never faster.
export function milliseconds(work: () => unknown, tries = 5): number {
  let best = Infinity;
  for (let i = 0; i < tries; i++) {
    const start = performance.now();
    work();
    best = Math.min(best, performance.now() - start);
  }
  return best;
}

// Rows of values as a table in the terminal, with the numbers on the right.
export function show(rows: Record<string, string | number>[]): void {
  const names = Object.keys(rows[0]);
  const text = (value: string | number) =>
    typeof value === "string" ? value : value.toLocaleString("en-US", { maximumFractionDigits: value < 1 ? 4 : value < 100 ? 2 : 0 });
  const widths = names.map((name) => Math.max(name.length, ...rows.map((row) => text(row[name]).length)));
  const line = (cells: (string | number)[]) =>
    cells.map((cell, i) => (typeof rows[0][names[i]] === "number" ? text(cell).padStart(widths[i]) : text(cell).padEnd(widths[i]))).join("   ").trimEnd();
  console.log([line(names), ...rows.map((row) => line(names.map((name) => row[name])))].join("\n"));
}
