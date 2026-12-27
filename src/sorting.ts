// Below zero: a comes first. Above zero: b comes first. Zero: they are equal.
export type Compare<T> = (a: T, b: T) => number;

export function insertionSort<T>(items: T[], compare: Compare<T>): T[] {
  const sorted = [...items];
  for (let i = 1; i < sorted.length; i++) {
    const card = sorted[i];
    let place = i;
    while (place > 0 && compare(sorted[place - 1], card) > 0) {
      sorted[place] = sorted[place - 1];
      place--;
    }
    sorted[place] = card;
  }
  return sorted;
}

// Two sorted piles become one. Only the two on top are ever compared.
export function merge<T>(left: T[], right: T[], compare: Compare<T>): T[] {
  const merged: T[] = [];
  let l = 0;
  let r = 0;
  while (l < left.length && r < right.length) {
    if (compare(left[l], right[r]) <= 0) merged.push(left[l++]);
    else merged.push(right[r++]);
  }
  while (l < left.length) merged.push(left[l++]);
  while (r < right.length) merged.push(right[r++]);
  return merged;
}

export function mergeSort<T>(items: T[], compare: Compare<T>): T[] {
  if (items.length < 2) return [...items];
  const middle = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, middle), compare);
  const right = mergeSort(items.slice(middle), compare);
  return merge(left, right, compare);
}

type Choose = (from: number, to: number) => number;
const theMiddle: Choose = (from, to) => Math.floor((from + to) / 2);

// Chooses one item, the pivot. Smaller ones go to the left, larger ones to the right, and then the same with both sides.
export function quickSort<T>(items: T[], compare: Compare<T>, choose = theMiddle): T[] {
  const sorted = [...items];

  function sortPart(from: number, to: number): void {
    if (from >= to) return;
    const pivot = sorted[choose(from, to)];
    let left = from;
    let right = to;
    while (left <= right) {
      while (compare(sorted[left], pivot) < 0) left++;
      while (compare(sorted[right], pivot) > 0) right--;
      if (left > right) break;
      [sorted[left], sorted[right]] = [sorted[right], sorted[left]];
      left++;
      right--;
    }
    sortPart(from, right);
    sortPart(left, to);
  }

  sortPart(0, sorted.length - 1);
  return sorted;
}
