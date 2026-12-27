type Box<K, V> = { key: K; value: V; newer?: Box<K, V>; older?: Box<K, V> };

// Holds a fixed number of things. When it is full, whatever has not been used for the longest time goes out.
export class LruCache<K, V> {
  hits = 0;
  misses = 0;
  #room: number;
  #boxes = new Map<K, Box<K, V>>(); // to find a box at once
  #newest: Box<K, V> | undefined; //   and a chain, to know the order
  #oldest: Box<K, V> | undefined;

  constructor(room: number) {
    this.#room = room;
  }

  get(key: K): V | undefined {
    const box = this.#boxes.get(key);
    if (!box) {
      this.misses++;
      return undefined;
    }
    this.hits++;
    this.#takeOut(box);
    this.#putInFront(box);
    return box.value;
  }

  set(key: K, value: V): void {
    const known = this.#boxes.get(key);
    if (known) this.#takeOut(known);
    else if (this.#boxes.size === this.#room && this.#oldest) {
      this.#boxes.delete(this.#oldest.key);
      this.#takeOut(this.#oldest);
    }
    const box = { key, value };
    this.#boxes.set(key, box);
    this.#putInFront(box);
  }

  delete(key: K): void {
    const box = this.#boxes.get(key);
    if (!box) return;
    this.#takeOut(box);
    this.#boxes.delete(key);
  }

  // From new to old.
  keys(): K[] {
    const found: K[] = [];
    for (let box = this.#newest; box; box = box.older) found.push(box.key);
    return found;
  }

  // The neighbours take each other's hand.
  #takeOut(box: Box<K, V>): void {
    if (box.newer) box.newer.older = box.older;
    else this.#newest = box.older;
    if (box.older) box.older.newer = box.newer;
    else this.#oldest = box.newer;
  }

  #putInFront(box: Box<K, V>): void {
    box.newer = undefined;
    box.older = this.#newest;
    if (this.#newest) this.#newest.newer = box;
    else this.#oldest = box;
    this.#newest = box;
  }
}

// The same in a few lines. A Map in JavaScript remembers in which order things were put in, so the first key is the oldest.
export class SmallLru<K, V> {
  #room: number;
  #items = new Map<K, V>();

  constructor(room: number) {
    this.#room = room;
  }

  get(key: K): V | undefined {
    const value = this.#items.get(key);
    if (value === undefined) return undefined;
    this.#items.delete(key);
    this.#items.set(key, value);
    return value;
  }

  set(key: K, value: V): void {
    this.#items.delete(key);
    this.#items.set(key, value);
    if (this.#items.size > this.#room) {
      for (const oldest of this.#items.keys()) {
        this.#items.delete(oldest);
        break;
      }
    }
  }

  keys(): K[] {
    return [...this.#items.keys()].reverse();
  }
}
