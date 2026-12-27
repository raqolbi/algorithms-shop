import type { Link } from "./chain.ts";

// Remembers every state, and copies none of them.
export class Undo<T> {
  now: T;
  #past: Link<T> | undefined;
  #future: Link<T> | undefined;

  constructor(start: T) {
    this.now = start;
  }

  change(next: T): void {
    this.#past = { value: this.now, next: this.#past };
    this.#future = undefined;
    this.now = next;
  }

  undo(): boolean {
    if (!this.#past) return false;
    this.#future = { value: this.now, next: this.#future };
    this.now = this.#past.value;
    this.#past = this.#past.next;
    return true;
  }

  redo(): boolean {
    if (!this.#future) return false;
    this.#past = { value: this.now, next: this.#past };
    this.now = this.#future.value;
    this.#future = this.#future.next;
    return true;
  }
}
