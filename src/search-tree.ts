type Knot<K, V> = { key: K; value: V; smaller?: Knot<K, V>; larger?: Knot<K, V> };

// Everything smaller hangs on the left, everything larger on the right, at every knot.
export class SearchTree<K extends string | number, V> {
  length = 0;
  #top: Knot<K, V> | undefined;

  set(key: K, value: V): void {
    if (!this.#top) {
      this.#top = { key, value };
      this.length++;
      return;
    }
    let knot = this.#top;
    while (key !== knot.key) {
      const side = key < knot.key ? "smaller" : "larger";
      const next = knot[side];
      if (!next) {
        knot[side] = { key, value };
        this.length++;
        return;
      }
      knot = next;
    }
    knot.value = value;
  }

  get(key: K): V | undefined {
    let knot = this.#top;
    while (knot && knot.key !== key) knot = key < knot.key ? knot.smaller : knot.larger;
    return knot?.value;
  }

  // First everything on the left, then the knot itself, then everything on the right: that is in order.
  keys(): K[] {
    const found: K[] = [];
    const walk = (knot?: Knot<K, V>): void => {
      if (!knot) return;
      walk(knot.smaller);
      found.push(knot.key);
      walk(knot.larger);
    };
    walk(this.#top);
    return found;
  }

  // The number of steps to the lowest knot. Counted with a list of our own, because a bad tree is too deep to call itself.
  depth(): number {
    let level = this.#top ? [this.#top] : [];
    let depth = 0;
    for (; level.length; depth++) level = level.flatMap(({ smaller, larger }) => [smaller, larger].filter((knot) => knot !== undefined));
    return depth;
  }
}
