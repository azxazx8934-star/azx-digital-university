import { test } from "node:test";
import assert from "node:assert/strict";
import { WEEKS, LESSONS, MONTH_PROJECTS } from "../src/content/formation/index.ts";
import { YEARS, DEPARTMENTS } from "../src/content/curriculum.ts";

test("12 semaines de 6 jours chacune", () => {
  assert.equal(WEEKS.length, 12);
  WEEKS.forEach((w, i) => {
    assert.equal(w.num, i + 1);
    assert.equal(w.days.length, 6, `semaine ${w.num}`);
    w.days.forEach((d, j) => assert.equal(d.num, j + 1));
  });
  assert.equal(LESSONS.length, 72);
});

test("identifiants de séance uniques", () => {
  assert.equal(new Set(LESSONS.map((l) => l.id)).size, LESSONS.length);
});

test("chaque quiz a 10 questions valides", () => {
  for (const w of WEEKS) {
    assert.equal(w.quiz.length, 10, `quiz semaine ${w.num}`);
    assert.equal(new Set(w.quiz.map((q) => q.id)).size, w.quiz.length);
    for (const q of w.quiz) {
      assert.ok(q.answer >= 0 && q.answer < q.choices.length, `S${w.num} ${q.id}`);
      assert.ok(q.explain.length > 0);
    }
  }
});

test("chaque séance a du contenu et un exercice", () => {
  for (const l of LESSONS) {
    assert.ok(l.day.sections.length > 0, l.id);
    assert.ok(l.day.exercises.length > 0, l.id);
    for (const ex of l.day.exercises) assert.ok(ex.steps.every((s) => s.trim().length > 0), l.id);
  }
});

test("la semaine 1 vient du PDF, les autres sont marquées à vérifier", () => {
  assert.equal(WEEKS[0].source, "pdf");
  WEEKS.slice(1).forEach((w) => assert.equal(w.source, "a-verifier"));
});

test("cursus : 3 années, 8 départements à 100 %, modules rattachés", () => {
  assert.equal(YEARS.length, 3);
  assert.equal(DEPARTMENTS.length, 8);
  assert.equal(DEPARTMENTS.reduce((a, d) => a + d.share, 0), 100);
  const ids = new Set(DEPARTMENTS.map((d) => d.id));
  for (const y of YEARS) for (const m of y.modules) assert.ok(ids.has(m.dept), m.code);
  assert.equal(MONTH_PROJECTS.length, 3);
});
