import { hash } from "./hash.ts";

// Remembers of a huge number of texts whether it has seen them, without keeping the texts.
// "No" is certain. "Yes" means: probably.
export class BloomFilter {
  size: number;
  hashes: number;
  #bits: Uint32Array;

  // For one mistake in a hundred: ten bits for every text, and seven hashes.
  constructor(texts: number, bitsPerText = 10) {
    this.size = Math.ceil(texts * bitsPerText);
    this.hashes = Math.max(1, Math.round(bitsPerText * Math.LN2));
    this.#bits = new Uint32Array(Math.ceil(this.size / 32));
  }

  add(text: string): void {
    for (const place of this.#places(text)) this.#bits[place >>> 5] |= 1 << (place & 31);
  }

  mayHave(text: string): boolean {
    return this.#places(text).every((place) => (this.#bits[place >>> 5] & (1 << (place & 31))) !== 0);
  }

  get bytes(): number {
    return this.#bits.byteLength;
  }

  // Two numbers are enough to make as many places as you like.
  #places(text: string): number[] {
    const first = hash(text);
    const second = (hash(`${text}#`) | 1) >>> 0;
    return Array.from({ length: this.hashes }, (_, i) => (first + i * second) % this.size);
  }
}
