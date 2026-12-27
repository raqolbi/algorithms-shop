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
