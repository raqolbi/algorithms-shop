import assert from "node:assert/strict";
import { test } from "node:test";
import { inOrder } from "./first-things.ts";
import { fewestStreets, islands, neighboursOf } from "./graph.ts";
import { streets } from "./village.ts";

const village = neighboursOf(streets);

test("the way with the fewest streets", () => {
  assert.deepEqual(fewestStreets(village, "shop", "Wati"), ["shop", "mosque", "bridge", "Wati"]);
  assert.deepEqual(fewestStreets(village, "shop", "shop"), ["shop"]);
  assert.equal(fewestStreets(village, "shop", "the moon"), undefined);
});

test("two bad roads, and the neighbourhood falls apart", () => {
  assert.equal(islands(village).length, 1);
  const flood = streets.filter(([from, to]) => ![from, to].includes("field") || to === "station");
  assert.deepEqual(islands(neighboursOf(flood)).map((island) => island.length), [7, 3]);
});

test("first things first", () => {
  const { order, stuck } = inOrder({ open: ["lights", "drawer"], drawer: ["lights"], lights: [] });
  assert.deepEqual(order, ["lights", "drawer", "open"]);
  assert.deepEqual(stuck, []);
  assert.deepEqual(inOrder({ hen: ["egg"], egg: ["hen"], rice: [] }), { order: ["rice"], stuck: ["hen", "egg"] });
});
