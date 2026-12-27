export type Shift = { day: string; part: "morning" | "evening" };

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const week: Shift[] = DAYS.flatMap((day): Shift[] => [{ day, part: "morning" }, { day, part: "evening" }]);

export type Rule = (person: string, shift: Shift, roster: string[]) => boolean;

// Fills the shifts one by one. If somebody does not fit, the next one gets a try. If nobody fits, the last choice was wrong.
export function makeRoster(shifts: Shift[], people: string[], rules: Rule[]): { roster: string[] | undefined; tries: number } {
  const roster: string[] = [];
  let tries = 0;

  function fill(): boolean {
    if (roster.length === shifts.length) return true;
    const shift = shifts[roster.length];
    for (const person of people) {
      tries++;
      if (!rules.every((rule) => rule(person, shift, roster))) continue;
      roster.push(person);
      if (fill()) return true;
      roster.pop();
    }
    return false;
  }

  return { roster: fill() ? roster : undefined, tries };
}
