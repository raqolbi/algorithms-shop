import { firstWhere } from "./search.ts";

// Sorted keys, divided over pages. A page that gets too full is torn into two halves.
export class Pages<K extends string | number> {
  pages: K[][] = [[]];
  size: number;

  constructor(size = 200) {
    this.size = size;
  }

  add(key: K): void {
    const number = this.#pageFor(key);
    const page = this.pages[number];
    const place = firstWhere(page.length, (i) => page[i] >= key);
    if (page[place] === key) return;
    page.splice(place, 0, key);
    if (page.length > this.size) this.pages.splice(number + 1, 0, page.splice(this.size / 2));
  }

  has(key: K): boolean {
    const page = this.pages[this.#pageFor(key)];
    return page[firstWhere(page.length, (i) => page[i] >= key)] === key;
  }

  keys(): K[] {
    return this.pages.flat();
  }

  // The last page that does not begin after this key.
  #pageFor(key: K): number {
    return Math.max(0, firstWhere(this.pages.length, (i) => this.pages[i][0] > key) - 1);
  }
}
