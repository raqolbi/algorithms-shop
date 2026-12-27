// The first place from 0 up to `length` where the answer is yes. In front of it everything must be no, and behind it yes.
// If the answer is never yes, you get `length`.
export function firstWhere(length: number, isYes: (place: number) => boolean): number {
  let low = 0; //       everything before this place is no
  let high = length; // from this place on everything is yes
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (isYes(middle)) high = middle;
    else low = middle + 1;
  }
  return low;
}

// All items from `from` up to but not including `to`, out of a list that is sorted by `keyOf`.
export function between<T, K>(items: T[], from: K, to: K, keyOf: (item: T) => K): T[] {
  const start = firstWhere(items.length, (i) => keyOf(items[i]) >= from);
  const end = firstWhere(items.length, (i) => keyOf(items[i]) >= to);
  return items.slice(start, end);
}
