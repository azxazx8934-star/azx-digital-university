import { test } from "node:test";
import assert from "node:assert/strict";
import { bestStreak, weekActivity } from "../src/lib/week.ts";

const data = (days: string[]) => ({ events: days.map((d) => ({ at: `${d}T10:00:00.000Z` })) });

test("semaine en cours : lundi à dimanche, jours comptés au bon endroit", () => {
  const w = weekActivity(data(["2026-12-27", "2026-12-28", "2026-12-30", "2026-12-30"]), new Date("2026-12-30T12:00:00Z"));
  assert.deepEqual(w.map((x) => x.count), [1, 0, 2, 0, 0, 0, 0]);
  assert.equal(w.findIndex((x) => x.today), 2);
  const dimanche = weekActivity(data(["2026-12-28"]), new Date("2027-01-03T12:00:00Z"));
  assert.equal(dimanche[0].count, 1);
  assert.equal(dimanche[6].today, true);
});

test("plus longue série : gardée après une pause, passage d'année compris", () => {
  assert.equal(bestStreak(data([])), 0);
  assert.equal(bestStreak(data(["2026-12-31", "2026-12-30", "2027-01-01", "2027-01-05"])), 3);
});
