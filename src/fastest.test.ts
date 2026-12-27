import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { fastest, roadsOf } from "./fastest.ts";
import { streets, type Street } from "./village.ts";

test("to Mrs Wati: more streets, less time", () => {
  const found = fastest(roadsOf(streets), "shop", "Wati");
  assert.equal(found?.minutes, 12);
  assert.deepEqual(found.route, ["shop", "school", "clinic", "field", "Wati"]);
  assert.equal(fastest(roadsOf(streets), "shop", "the moon"), undefined);
});

test("the same as trying every way in, on two hundred small maps", () => {
  const roll = dice(16);
  for (let round = 0; round < 200; round++) {
    const places = 7;
    const map: Street[] = Array.from({ length: 12 }, () => [`${Math.floor(roll() * places)}`, `${Math.floor(roll() * places)}`, 1 + Math.floor(roll() * 9)]);
    // Slow and simple: keep improving every place until nothing changes any more.
    const minutes = new Map([["0", 0]]);
    for (let changed = true; changed; ) {
      changed = false;
      for (const [a, b, cost] of [...map, ...map.map(([a, b, cost]): Street => [b, a, cost])]) {
        const arrival = (minutes.get(a) ?? Infinity) + cost;
        if (arrival < (minutes.get(b) ?? Infinity)) {
          minutes.set(b, arrival);
          changed = true;
        }
      }
    }
    for (let to = 0; to < places; to++) assert.equal(fastest(roadsOf(map), "0", `${to}`)?.minutes, minutes.get(`${to}`));
  }
});
