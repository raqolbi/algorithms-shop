import { routeTo } from "./graph.ts";
import { Heap } from "./heap.ts";
import type { Street } from "./village.ts";

export type Roads = Map<string, { to: string; minutes: number }[]>;

export function roadsOf(streets: Street[]): Roads {
  const roads: Roads = new Map();
  const add = (from: string, to: string, minutes: number) => {
    const known = roads.get(from);
    if (known) known.push({ to, minutes });
    else roads.set(from, [{ to, minutes }]);
  };
  for (const [from, to, minutes] of streets) {
    add(from, to, minutes);
    add(to, from, minutes);
  }
  return roads;
}

// Always go on from the place that you can reach soonest. When a place gets its turn, its time is final.
export function fastest(roads: Roads, from: string, to: string): { minutes: number; route: string[]; visited: number } | undefined {
  const best = new Map<string, number>([[from, 0]]);
  const cameFrom = new Map<string, string | undefined>([[from, undefined]]);
  const waiting = new Heap<{ place: string; minutes: number }>((a, b) => a.minutes - b.minutes);
  waiting.add({ place: from, minutes: 0 });

  let visited = 0;
  for (let next = waiting.take(); next; next = waiting.take()) {
    const { place, minutes } = next;
    if (minutes > (best.get(place) ?? Infinity)) continue; // an old note: a faster way was found since
    visited++;
    if (place === to) return { minutes, route: routeTo(to, cameFrom), visited };

    for (const road of roads.get(place) ?? []) {
      const arrival = minutes + road.minutes;
      if (arrival >= (best.get(road.to) ?? Infinity)) continue;
      best.set(road.to, arrival);
      cameFrom.set(road.to, place);
      waiting.add({ place: road.to, minutes: arrival });
    }
  }
  return undefined;
}
