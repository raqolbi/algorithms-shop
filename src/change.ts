// What is in the drawer of a full till, from large to small.
export const RUPIAH = [100_000, 50_000, 20_000, 10_000, 5000, 2000, 1000, 500, 200, 100];

// The way everybody does it: as many as possible of the largest, then of the next one, and so on.
export function largestFirst(amount: number, notes: number[]): number[] | undefined {
  const given: number[] = [];
  for (const note of notes.toSorted((a, b) => b - a)) {
    while (amount >= note) {
      given.push(note);
      amount -= note;
    }
  }
  return amount === 0 ? given : undefined;
}

export const calls = { made: 0 };

// "The fewest notes for 14,000 is one more than the fewest notes for what is left after the first note."
export function byAsking(amount: number, notes: number[]): number {
  calls.made++;
  if (amount === 0) return 0;
  let fewest = Infinity;
  for (const note of notes) {
    if (note <= amount) fewest = Math.min(fewest, 1 + byAsking(amount - note, notes));
  }
  return fewest;
}

// The same, but every answer is written down the first time.
export function byRemembering(amount: number, notes: number[], known = new Map<number, number>([[0, 0]])): number {
  const answer = known.get(amount);
  if (answer !== undefined) return answer;
  calls.made++;
  let fewest = Infinity;
  for (const note of notes) {
    if (note <= amount) fewest = Math.min(fewest, 1 + byRemembering(amount - note, notes, known));
  }
  known.set(amount, fewest);
  return fewest;
}

// From small to large, so that every answer that you need is already there.
export function change(amount: number, notes: number[], step = 100): number[] | undefined {
  const size = amount / step;
  const fewest = [0];
  const last: number[] = [0];
  for (let place = 1; place <= size; place++) {
    fewest[place] = Infinity;
    for (const note of notes) {
      const before = place - note / step;
      if (before >= 0 && fewest[before] + 1 < fewest[place]) {
        fewest[place] = fewest[before] + 1;
        last[place] = note;
      }
    }
  }
  if (!Number.isInteger(size) || fewest[size] === Infinity) return undefined;

  const given: number[] = [];
  for (let left = amount; left > 0; left -= last[left / step]) given.push(last[left / step]);
  return given.sort((a, b) => b - a);
}
