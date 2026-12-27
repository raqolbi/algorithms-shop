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
