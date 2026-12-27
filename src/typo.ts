// How many letters do you have to add, drop or change to get from one word to the other?
export function distance(from: string, to: string): number {
  let above = Array.from({ length: to.length + 1 }, (_, i) => i);
  for (let i = 1; i <= from.length; i++) {
    const row = [i];
    for (let j = 1; j <= to.length; j++) {
      const changed = above[j - 1] + (from[i - 1] === to[j - 1] ? 0 : 1);
      row.push(Math.min(changed, above[j] + 1, row[j - 1] + 1));
    }
    above = row;
  }
  return above[to.length];
}

// The words that are at most a few letters away, the nearest first.
export function didYouMean(typed: string, words: Iterable<string>, most = 2): string[] {
  const near: { word: string; away: number }[] = [];
  for (const word of words) {
    if (Math.abs(word.length - typed.length) > most) continue;
    const away = distance(typed, word);
    if (away <= most) near.push({ word, away });
  }
  return near.sort((a, b) => a.away - b.away).map(({ word }) => word);
}
