import { hash } from "./hash.ts";

type Entry<V> = { key: string; value: V };

export class HashTable<V> {
  drawers: Entry<V>[][];
  length = 0;
  looks = 0;

  constructor(drawers = 16) {
    this.drawers = Array.from({ length: drawers }, () => []);
  }

  get(key: string): V | undefined {
    return this.#find(key)?.value;
  }

  set(key: string, value: V): void {
    const entry = this.#find(key);
    if (entry) {
      entry.value = value;
    } else {
      this.#drawer(key).push({ key, value });
      this.length++;
    }
  }

  #drawer(key: string): Entry<V>[] {
    return this.drawers[hash(key) % this.drawers.length];
  }

  #find(key: string): Entry<V> | undefined {
    for (const entry of this.#drawer(key)) {
      this.looks++;
      if (entry.key === key) return entry;
    }
    return undefined;
  }
}
