import type { Rule } from "./roster.ts";

export const people = ["Lia", "Bimo", "Sari"];

export const rules: Rule[] = [
  // Nobody works two shifts in a row.
  (person, _, roster) => roster.at(-1) !== person,
  // Nobody works more than five shifts a week.
  (person, _, roster) => roster.filter((name) => name === person).length < 5,
  // Lia has an evening course on Tuesday and Thursday.
  (person, { day, part }) => !(person === "Lia" && part === "evening" && ["Tue", "Thu"].includes(day)),
  // Bimo is free on Sunday.
  (person, { day }) => !(person === "Bimo" && day === "Sun"),
  // Sari brings her children to school, so no mornings from Monday to Friday.
  (person, { day, part }) => !(person === "Sari" && part === "morning" && !["Sat", "Sun"].includes(day)),
];
