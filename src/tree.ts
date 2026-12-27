import type { Row } from "./categories.ts";
import { Ring } from "./ring.ts";

export type Node = { id: number; name: string; children: Node[] };

// From rows to a tree, in two walks past the rows. Whoever has no parent stands at the top.
export function buildTree(rows: Row[]): Node[] {
  const nodes = rows.map(({ id, name }): Node => ({ id, name, children: [] }));
  const byId = new Map(nodes.map((node) => [node.id, node]));

  const top: Node[] = [];
  for (const [i, { parent }] of rows.entries()) {
    if (parent === undefined) top.push(nodes[i]);
    else byId.get(parent)?.children.push(nodes[i]);
  }
  return top;
}

// Deep first: into every branch down to the bottom, before the next branch gets its turn.
export function deepFirst(node: Node, visit: (node: Node, depth: number) => void, depth = 0): void {
  visit(node, depth);
  for (const child of node.children) deepFirst(child, visit, depth + 1);
}

// Level by level: whoever is found first is visited first, so this needs a queue.
export function byLevel(top: Node[], visit: (node: Node) => void): void {
  const waiting = new Ring<Node>();
  for (const node of top) waiting.add(node);
  for (let node = waiting.take(); node; node = waiting.take()) {
    visit(node);
    for (const child of node.children) waiting.add(child);
  }
}

// What a node is worth: its own amount, and that of everything below it.
export function totalOf(node: Node, own: (node: Node) => number): number {
  let total = own(node);
  for (const child of node.children) total += totalOf(child, own);
  return total;
}

// The rows that you never reach from the top: their parent does not exist, or they hang in a circle.
export function lostRows(rows: Row[]): Row[] {
  const reached = new Set<number>();
  for (const node of buildTree(rows)) deepFirst(node, ({ id }) => reached.add(id));
  return rows.filter(({ id }) => !reached.has(id));
}
