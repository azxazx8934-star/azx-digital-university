import { test } from "node:test";
import assert from "node:assert/strict";
import { SESSIONS, DAY_PLAN } from "../src/content/programme/index.ts";
import { STEPS, stepKey } from "../src/content/cours/ordinateur-internet.ts";
import { DEPARTMENTS, HOURS, YEARS } from "../src/content/curriculum.ts";
import { blockKey, currentSession, sessionDone } from "../src/lib/programme.ts";
import { isRight, wordQuiz } from "../src/lib/reponses.ts";

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

test("72 séances de 180 minutes, et les tâches de chaque bloc font sa durée", () => {
  assert.equal(SESSIONS.length, 72);
  assert.equal(sum(DAY_PLAN.map((b) => b.minutes)), 180);
  for (const s of SESSIONS) {
    assert.deepEqual(s.blocks.map((b) => [b.id, b.minutes]), DAY_PLAN.map((b) => [b.id, b.minutes]), s.id);
    for (const b of s.blocks) {
      assert.equal(sum(b.tasks.map((t) => t.min)), b.minutes, `${s.id} ${b.id}`);
      assert.ok(b.tasks.every((t) => t.min > 0 && !t.text.includes("undefined")), `${s.id} ${b.id}`);
      assert.ok(b.done.length > 10, `${s.id} ${b.id}`);
    }
  }
});

test("60 leçons d'allemand et 12 tests, avec des questions valides", () => {
  assert.equal(SESSIONS.filter((s) => s.german).length, 60);
  for (const s of SESSIONS) {
    assert.ok(!!s.german !== !!s.review, s.id);
    if (s.german) {
      assert.ok(s.german.words.length >= 7 && s.german.words.every((w) => w.de && w.fr), s.id);
      assert.equal(s.german.questions.length, 5, s.id);
    }
    for (const q of [...(s.german?.questions ?? []), ...s.extra.questions]) assert.ok(q.q && q.a.length && q.a.every((a) => a && isRight(a, q.a)), `${s.id} ${q.q}`);
    assert.ok(s.extra.questions.length >= 2 && s.extra.todo.length >= 1, s.id);
  }
});

test("test de mots : 12 mots, 4 choix différents, une bonne réponse", () => {
  for (const s of SESSIONS.filter((x) => x.review)) {
    const words = s.review!.words;
    for (const round of [0, 1, 2]) {
      const quiz = wordQuiz(words, s.week.num * 100 + round);
      assert.equal(quiz.length, 12, s.id);
      for (const q of quiz) {
        assert.equal(new Set(q.choices).size, 4, `${s.id} ${q.fr}`);
        assert.ok(words.some((w) => w.fr === q.fr && w.de === q.choices[q.answer]), `${s.id} ${q.fr}`);
      }
    }
  }
});

test("les neuf étapes du cours interactif sont placées une fois, dans l'ordre", () => {
  assert.deepEqual(SESSIONS.flatMap((s) => s.steps), STEPS.map((s) => s.num));
});

test("réponses tapées : souples sur la forme, strictes sur le fond", () => {
  assert.ok(isRight(" Fünf ", ["fünf"]));
  assert.ok(isRight("4 000 F", ["4000"]));
  assert.ok(isRight("grussen", ["Grüßen"]) === false);
  assert.ok(isRight("-2", ["−2"]));
  assert.ok(isRight("Was kostet das ?", ["Was kostet das?"]));
  assert.ok(isRight("25%", ["25"]));
  assert.ok(!isRight("", ["a"]));
  assert.ok(!isRight("der", ["den"]));
});

test("progression : bloc par bloc, et une leçon validée compte", () => {
  const d = { selfChecks: {} as Record<string, boolean>, lessons: {} as Record<string, { state: "valide"; updatedAt: string }> };
  const [a, b] = SESSIONS;
  assert.equal(currentSession(d), a);
  for (const x of ["allemand", "second", "bilan"] as const) d.selfChecks[blockKey(a.id, x)] = true;
  d.lessons[a.id] = { state: "valide", updatedAt: "" };
  assert.ok(!sessionDone(d, a), "les étapes du cours interactif manquent");
  for (const n of a.steps) d.selfChecks[stepKey(n)] = true;
  assert.ok(sessionDone(d, a));
  assert.equal(currentSession(d), b);
});

test("cursus : heures par an et parts des départements respectées", () => {
  const all = YEARS.flatMap((y) => y.modules);
  assert.equal(new Set(all.map((m) => m.code)).size, all.length);
  for (const y of YEARS) {
    assert.equal(sum(y.modules.map((m) => m.hours)), HOURS.departments, `année ${y.num}`);
    for (const m of y.modules) {
      assert.ok(m.months[0] <= m.months[1] && m.months[0] > (y.num - 1) * 12 && m.months[1] <= y.num * 12, m.code);
      assert.ok(m.skills.length === 3 && m.proof, m.code);
    }
  }
  for (const d of DEPARTMENTS) assert.ok(Math.abs(sum(all.filter((m) => m.dept === d.id).map((m) => m.hours)) - (HOURS.departments * 3 * d.share) / 100) < 1, d.id);
});
