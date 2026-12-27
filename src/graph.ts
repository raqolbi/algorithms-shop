import { Ring } from "./ring.ts";
import type { Street } from "./village.ts";

// For every place: where can you go from here? A street works in both directions, so it is written down twice.
export type Neighbours = Map<string, string[]>;

export function neighboursOf(streets: Street[]): Neighbours {
  const neighbours: Neighbours = new Map();
  const add = (from: string, to: string) => {
    const known = neighbours.get(from);
    if (known) known.push(to);
    else neighbours.set(from, [to]);
  };
  for (const [from, to] of streets) {
    add(from, to);
    add(to, from);
  }
  return neighbours;
}

// First everything one street away, then everything two streets away, and so on, like a ring in the water.
export function fewestStreets(neighbours: Neighbours, from: string, to: string): string[] | undefined {
  const cameFrom = new Map<string, string | undefined>([[from, undefined]]);
  const waiting = new Ring<string>();
  waiting.add(from);

  for (let place = waiting.take(); place !== undefined; place = waiting.take()) {
    if (place === to) return routeTo(to, cameFrom);
    for (const next of neighbours.get(place) ?? []) {
      if (cameFrom.has(next)) continue;
      cameFrom.set(next, place);
      waiting.add(next);
    }
  }
  return undefined;
}

// Walk back from the end: where did I come from, and where did I come from then?
export function routeTo(to: string, cameFrom: Map<string, string | undefined>): string[] {
  const route: string[] = [];
  for (let place: string | undefined = to; place !== undefined; place = cameFrom.get(place)) route.push(place);
  return route.reverse();
}

// Which places can reach each other? Every group is an island.
export function islands(neighbours: Neighbours): string[][] {
  const seen = new Set<string>();
  const found: string[][] = [];
  for (const start of neighbours.keys()) {
    if (seen.has(start)) continue;
    const island = [start];
    seen.add(start);
    for (const place of island) {
      for (const next of neighbours.get(place) ?? []) {
        if (seen.has(next)) continue;
        seen.add(next);
        island.push(next);
      }
    }
    found.push(island);
  }
  return found;
}
