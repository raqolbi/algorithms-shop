import { inOrder } from "../src/first-things.ts";
import { fewestStreets, islands, neighboursOf } from "../src/graph.ts";
import { streets } from "../src/village.ts";

const village = neighboursOf(streets);
console.log(village.get("market"));
console.log(fewestStreets(village, "shop", "Wati")?.join(" > "));

console.log("\nHigh water: nobody gets through at the field, except to the station");
const flood = streets.filter(([from, to]) => ![from, to].includes("field") || to === "station");
for (const island of islands(neighboursOf(flood))) console.log(island.join(", "));

console.log("\nOpening the shop");
console.log(
  inOrder({
    "open the door": ["count the drawer", "sweep the floor", "start the till"],
    "start the till": ["lights on"],
    "count the drawer": ["fetch the money"],
    "sweep the floor": ["lights on"],
    "fetch the money": [],
    "lights on": [],
  }).order.join("\n"),
);
