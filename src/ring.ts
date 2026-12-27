// First in, first out. The places form a circle, so nobody has to move up.
export class Ring<T> {
  length = 0;
  #places: (T | undefined)[];
  #first = 0;

  constructor(size = 8) {
    this.#places = new Array(size);
  }

  add(item: T): void {
    if (this.length === this.#places.length) this.#grow();
    this.#places[(this.#first + this.length) % this.#places.length] = item;
    this.length++;
  }

  take(): T | undefined {
    if (this.length === 0) return undefined;
    const item = this.#places[this.#first];
    this.#places[this.#first] = undefined;
    this.#first = (this.#first + 1) % this.#places.length;
    this.length--;
    return item;
  }

  #grow(): void {
    const old = this.#places;
    this.#places = new Array(old.length * 2);
    for (let i = 0; i < this.length; i++) this.#places[i] = old[(this.#first + i) % old.length];
    this.#first = 0;
  }
}

// Keeps the last few, and forgets the oldest one when it is full.
export class LastFew<T> {
  #places: T[] = [];
  #next = 0;
  #size: number;

  constructor(size: number) {
    this.#size = size;
  }

  add(item: T): void {
    this.#places[this.#next] = item;
    this.#next = (this.#next + 1) % this.#size;
  }

  // From old to new.
  toArray(): T[] {
    if (this.#places.length < this.#size) return [...this.#places];
    return [...this.#places.slice(this.#next), ...this.#places.slice(0, this.#next)];
  }
}
