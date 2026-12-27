import { categories, type Row } from "../src/categories.ts";
import { milliseconds, show } from "../src/measure.ts";
import { products } from "../src/shop.ts";
import { buildTree, deepFirst, totalOf, type Node } from "../src/tree.ts";

const perKind = new Map<string, number>();
for (const { kind } of products) perKind.set(kind, (perKind.get(kind) ?? 0) + 1);
const own = (node: Node) => perKind.get(node.name) ?? 0;

for (const node of buildTree(categories).slice(0, 2)) {
  deepFirst(node, (one, depth) => {
    console.log(`${"  ".repeat(depth)}${one.name}`.padEnd(24) + String(totalOf(one, own)).padStart(4));
  });
}

// The way it is often written: every node looks for its children in all of the rows.
type Found = { id: number; name: string; children: Found[] };
const childrenOf = (rows: Row[], parent?: number): Found[] =>
  rows.filter((row) => row.parent === parent).map(({ id, name }) => ({ id, name, children: childrenOf(rows, id) }));

console.log("\nBuilding the tree, in milliseconds");
show(
  [100, 1000, 10_000].map((rows) => {
    const many: Row[] = Array.from({ length: rows }, (_, i) => ({ id: i, name: `row ${i}`, parent: i ? Math.floor((i - 1) / 5) : undefined }));
    return { rows, "looking in all rows": milliseconds(() => childrenOf(many), 2), "with a Map": milliseconds(() => buildTree(many)) };
  }),
);
