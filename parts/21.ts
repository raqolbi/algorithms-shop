import { BloomFilter } from "../src/bloom.ts";
import { milliseconds, show } from "../src/measure.ts";

const COUNT = 200_000;
const known = Array.from({ length: COUNT }, (_, i) => `voucher-${i * 7}`);
const strangers = Array.from({ length: COUNT }, (_, i) => `stranger-${i}`);

const memory = (make: () => unknown) => {
  globalThis.gc?.();
  const before = process.memoryUsage();
  const kept = make();
  globalThis.gc?.();
  const after = process.memoryUsage();
  return kept ? Math.round((after.heapUsed + after.external - before.heapUsed - before.external) / 1024) : 0;
};

console.log("200,000 vouchers, and then 200,000 others that were never put in");
show(
  [5, 8, 10, 15, 20].map((bits) => {
    const filter = new BloomFilter(COUNT, bits);
    for (const text of known) filter.add(text);
    const wrong = strangers.filter((text) => filter.mayHave(text)).length;
    return { "bits per voucher": bits, hashes: filter.hashes, kB: Math.round(filter.bytes / 1024), "wrong yes": wrong, "in percent": `${((wrong / COUNT) * 100).toFixed(3)}%`.padStart(8) };
  }),
);

console.log(`\nA Set with the same vouchers: ${memory(() => new Set(Array.from({ length: COUNT }, (_, i) => `voucher-${i * 7}`))).toLocaleString("en-US")} kB`);
const filter = new BloomFilter(COUNT);
for (const text of known) filter.add(text);
console.log(`200,000 questions: ${milliseconds(() => strangers.filter((text) => filter.mayHave(text)), 3).toFixed(0)} ms`);

console.log("\nToo many vouchers in a filter that was made for 200,000");
show(
  [1, 2, 3, 5].map((times) => {
    const small = new BloomFilter(COUNT);
    for (let i = 0; i < COUNT * times; i++) small.add(`voucher-${i}`);
    const wrong = strangers.filter((text) => small.mayHave(text)).length;
    return { "times too many": times, "in percent": `${((wrong / COUNT) * 100).toFixed(1)}%`.padStart(6) };
  }),
);
