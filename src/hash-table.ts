import { hash } from "./hash.ts";

type Entry<V> = { key: string; value: V };

export class HashTable<V> {
  drawers: Entry<V>[][];
  length = 0;
  looks = 0;
  hash: (key: string) => number;
  fullest: number;

  // `fullest`: how many items there may be per drawer, on average, before the table grows.
  constructor({ drawers = 16, fullest = 1, hash: recipe = hash } = {}) {
    this.drawers = Array.from({ length: drawers }, () => []);
    this.fullest = fullest;
    this.hash = recipe;
  }

  get(key: string): V | undefined {
    return this.#find(key)?.value;
  }

  set(key: string, value: V): void {
    const entry = this.#find(key);
    if (entry) {
      entry.value = value;
      return;
    }
    if (this.length === this.drawers.length * this.fullest) this.#grow();
    this.#drawer(key).push({ key, value });
    this.length++;
  }

  delete(key: string): boolean {
    const drawer = this.#drawer(key);
    const place = drawer.findIndex((entry) => entry.key === key);
    if (place < 0) return false;
    drawer.splice(place, 1);
    this.length--;
    return true;
  }

  // The division is a different one now, so about half of the entries belong in another drawer.
  #grow(): void {
    const old = this.drawers;
    this.drawers = Array.from({ length: old.length * 2 }, () => []);
    for (const drawer of old) {
      for (const entry of drawer) this.#drawer(entry.key).push(entry);
    }
  }

  #drawer(key: string): Entry<V>[] {
    return this.drawers[this.hash(key) % this.drawers.length];
  }

  #find(key: string): Entry<V> | undefined {
    for (const entry of this.#drawer(key)) {
      this.looks++;
      if (entry.key === key) return entry;
    }
    return undefined;
  }
}
