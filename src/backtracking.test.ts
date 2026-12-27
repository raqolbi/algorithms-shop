import assert from "node:assert/strict";
import { test } from "node:test";
import { dice } from "./dice.ts";
import { makeRoster, week } from "./roster.ts";
import { lengthOf, nearestFirst, shortestRound, untangle } from "./round.ts";
import { people, rules } from "./rules.ts";

test("the roster keeps every rule", () => {
  const { roster } = makeRoster(week, people, rules);
  assert.ok(roster);
  assert.equal(roster.length, 14);
  roster.forEach((person, i) => {
    for (const rule of rules) assert.ok(rule(person, week[i], roster.slice(0, i)));
  });
});

test("without Sari it cannot be done, and it knows that for sure", () => {
  assert.equal(makeRoster(week, ["Lia", "Bimo"], rules).roster, undefined);
});

const village = (places: number, seed: number) => {
  const roll = dice(seed);
  const homes = Array.from({ length: places }, () => [roll() * 20, roll() * 20]);
  return homes.map(([x, y]) => homes.map(([u, v]) => Math.hypot(x - u, y - v)));
};

test("turning back early finds the same round", () => {
  for (let seed = 1; seed <= 30; seed++) {
    const minutes = village(7, seed);
    const everything = shortestRound(minutes, false);
    const early = shortestRound(minutes);
    assert.ok(Math.abs(lengthOf(everything.round, minutes) - lengthOf(early.round, minutes)) < 1e-9);
    assert.ok(early.steps < everything.steps);
    const quick = untangle(nearestFirst(minutes), minutes);
    assert.deepEqual(quick.toSorted(), [0, 1, 2, 3, 4, 5, 6]);
    assert.ok(lengthOf(quick, minutes) >= lengthOf(early.round, minutes) - 1e-9);
  }
});
