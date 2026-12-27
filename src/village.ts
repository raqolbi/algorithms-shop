// The neighbourhood of Bu Tini's shop, which does not exist: from, to, and how many minutes on the motorbike.
export type Street = [from: string, to: string, minutes: number];

export const streets: Street[] = [
  ["shop", "mosque", 4],
  ["shop", "school", 2],
  ["mosque", "market", 3],
  ["mosque", "bridge", 9],
  ["school", "market", 6],
  ["school", "clinic", 3],
  ["market", "bridge", 5],
  ["clinic", "field", 4],
  ["market", "field", 7],
  ["bridge", "Wati", 5],
  ["field", "Wati", 3],
  ["field", "station", 2],
  ["station", "Joko", 1],
];
