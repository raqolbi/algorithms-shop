// A list on top of blocks of memory. A block has a fixed number of places and cannot get bigger.
export class GrowingList<T> {
  block: T[] = new Array(1);
  length = 0;
  copies = 0;
  nextSize: (size: number) => number;

  constructor(nextSize = (size: number) => size * 2) {
    this.nextSize = nextSize;
  }

  at(index: number): T | undefined {
    return index >= 0 && index < this.length ? this.block[index] : undefined;
  }

  push(item: T): void {
    if (this.length === this.block.length) this.#move(this.nextSize(this.block.length));
    this.block[this.length] = item;
    this.length++;
  }

  // Everything from this place on moves up one.
  insert(index: number, item: T): void {
    this.push(item);
    for (let i = this.length - 1; i > index; i--) {
      this.block[i] = this.block[i - 1];
      this.copies++;
    }
    this.block[index] = item;
  }

  // Everything after it moves back one.
  remove(index: number): T {
    const item = this.block[index];
    for (let i = index; i < this.length - 1; i++) {
      this.block[i] = this.block[i + 1];
      this.copies++;
    }
    this.length--;
    delete this.block[this.length];
    return item;
  }

  #move(size: number): void {
    const bigger = new Array<T>(size);
    for (let i = 0; i < this.length; i++) {
      bigger[i] = this.block[i];
      this.copies++;
    }
    this.block = bigger;
  }
}
