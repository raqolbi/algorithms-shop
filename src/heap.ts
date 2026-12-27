import type { Compare } from "./sorting.ts";

// Whoever comes first is always on top. The rest is only as tidy as it has to be:
// nobody stands above somebody who should come earlier.
export class Heap<T> {
  #items: T[] = [];
  #compare: Compare<T>;

  constructor(compare: Compare<T>) {
    this.#compare = compare;
  }

  get length(): number {
    return this.#items.length;
  }

  peek(): T | undefined {
    return this.#items[0];
  }

  // Start at the bottom, and climb as long as you should come before the one above you.
  add(item: T): void {
    const items = this.#items;
    items.push(item);
    let place = items.length - 1;
    while (place > 0) {
      const above = Math.floor((place - 1) / 2);
      if (this.#compare(items[place], items[above]) >= 0) break;
      [items[place], items[above]] = [items[above], items[place]];
      place = above;
    }
  }

  // The last one takes the empty place on top, and sinks until it stands above nobody who should come earlier.
  take(): T | undefined {
    const items = this.#items;
    const first = items[0];
    const last = items.pop();
    if (last === undefined || items.length === 0) return first;

    items[0] = last;
    let place = 0;
    while (true) {
      let next = place * 2 + 1;
      if (next >= items.length) break;
      if (next + 1 < items.length && this.#compare(items[next + 1], items[next]) < 0) next++;
      if (this.#compare(items[place], items[next]) <= 0) break;
      [items[place], items[next]] = [items[next], items[place]];
      place = next;
    }
    return first;
  }
}

// The first few in order, without sorting the rest. The heap keeps the worst of the best on top, ready to be thrown out.
export function firstFew<T>(items: Iterable<T>, count: number, compare: Compare<T>): T[] {
  const best = new Heap<T>((a, b) => compare(b, a));
  for (const item of items) {
    const worst = best.peek();
    if (best.length < count) {
      best.add(item);
    } else if (worst !== undefined && compare(item, worst) < 0) {
      best.take();
      best.add(item);
    }
  }
  const found: T[] = [];
  for (let item = best.take(); item !== undefined; item = best.take()) found.push(item);
  return found.reverse();
}
