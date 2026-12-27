import { dice } from "../src/dice.ts";
import { fastest, roadsOf } from "../src/fastest.ts";
import { fewestStreets, neighboursOf } from "../src/graph.ts";
import { milliseconds, show } from "../src/measure.ts";
import { streets, type Street } from "../src/village.ts";

const minutesOf = (route: string[]) => {
  const roads = roadsOf(streets);
  return route.slice(1).reduce((sum, to, i) => sum + (roads.get(route[i])?.find((road) => road.to === to)?.minutes ?? 0), 0);
};
const fewest = fewestStreets(neighboursOf(streets), "shop", "Wati") ?? [];
const quick = fastest(roadsOf(streets), "shop", "Wati");
show([
  { way: "fewest streets", minutes: minutesOf(fewest), route: fewest.join(" > ") },
  { way: "fastest", minutes: quick?.minutes ?? 0, route: quick?.route.join(" > ") ?? "" },
]);

// A city like a chessboard, with a random number of minutes for every street.
const city = (size: number): Street[] => {
  const roll = dice(16);
  const map: Street[] = [];
  const minutes = () => 1 + Math.floor(roll() * 9);
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      if (x + 1 < size) map.push([`${x},${y}`, `${x + 1},${y}`, minutes()]);
      if (y + 1 < size) map.push([`${x},${y}`, `${x},${y + 1}`, minutes()]);
    }
  }
  return map;
};

console.log("\nFrom one corner of a city to the other");
show(
  [10, 30, 100, 300].map((size) => {
    const roads = roadsOf(city(size));
    const to = `${size - 1},${size - 1}`;
    const found = fastest(roads, "0,0", to);
    return { crossings: size * size, visited: found?.visited ?? 0, minutes: found?.minutes ?? 0, ms: milliseconds(() => fastest(roads, "0,0", to), 3) };
  }),
);
