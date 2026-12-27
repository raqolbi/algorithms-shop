// `minutes[a][b]` is the time from a to b. Place 0 is the shop: every round begins and ends there.
export type Minutes = number[][];

export function lengthOf(round: number[], minutes: Minutes): number {
  let sum = 0;
  for (let i = 0; i < round.length; i++) sum += minutes[round[i]][round[(i + 1) % round.length]];
  return sum;
}

// Tries every order, but turns back as soon as it is already longer than the best one so far.
export function shortestRound(minutes: Minutes, turnBack = true): { round: number[]; steps: number } {
  const places = minutes.length;
  const now = [0];
  const used = new Set(now);
  let best: number[] = [];
  let bestLength = Infinity;
  let steps = 0;

  function goOn(length: number): void {
    steps++;
    if (turnBack && length >= bestLength) return;
    const here = now[now.length - 1];
    if (now.length === places) {
      if (length + minutes[here][0] < bestLength) {
        bestLength = length + minutes[here][0];
        best = [...now];
      }
      return;
    }
    for (let next = 1; next < places; next++) {
      if (used.has(next)) continue;
      now.push(next);
      used.add(next);
      goOn(length + minutes[here][next]);
      used.delete(next);
      now.pop();
    }
  }

  goOn(0);
  return { round: best, steps };
}

// Not perfect, but quick: always on to the nearest one that is left.
export function nearestFirst(minutes: Minutes): number[] {
  const round = [0];
  const left = new Set(minutes.keys());
  left.delete(0);
  while (left.size) {
    const here = round[round.length - 1];
    let nearest = -1;
    for (const place of left) if (nearest < 0 || minutes[here][place] < minutes[here][nearest]) nearest = place;
    left.delete(nearest);
    round.push(nearest);
  }
  return round;
}

// Then improve it: turn a piece of the round around, and keep it if that is shorter. Until nothing helps any more.
export function untangle(start: number[], minutes: Minutes): number[] {
  let round = start;
  for (let better = true; better; ) {
    better = false;
    for (let from = 1; from < round.length - 1; from++) {
      for (let to = from + 1; to < round.length; to++) {
        const other = [...round.slice(0, from), ...round.slice(from, to + 1).reverse(), ...round.slice(to + 1)];
        if (lengthOf(other, minutes) < lengthOf(round, minutes) - 1e-9) {
          round = other;
          better = true;
        }
      }
    }
  }
  return round;
}
