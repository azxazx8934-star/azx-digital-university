import { before, test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { CHALLENGES, EXERCISES, LINKS, PASS, QUIZ, SKILLS, STEPS } from "../src/content/cours/ordinateur-internet.ts";
import { calculJs, createLabo, NET_LINKS, type Labo, type NetResult } from "../src/lib/labo.ts";
import { buildPrompt, helpLevel } from "../src/lib/professeur.ts";
import type { AppData } from "../src/lib/store.ts";

let labo: Labo;
before(async () => {
  const wasm = await WebAssembly.instantiate(await readFile(join(process.cwd(), "public/wasm/azx_labo.wasm")), {});
  labo = createLabo(wasm.instance.exports as never);
});

const run = (src: string) => {
  const r = labo.load(src);
  assert.ok(r.ok, JSON.stringify(r));
  return labo.run();
};

test("neuf étapes, deux séances de 3 h, au moins 70 % de pratique", () => {
  assert.equal(STEPS.length, 9);
  for (const day of [1, 2]) assert.equal(STEPS.filter((s) => s.day === day).reduce((a, s) => a + s.minutes, 0), 180);
  assert.ok(STEPS.filter((s) => s.practice).reduce((a, s) => a + s.minutes, 0) / 360 >= 0.7);
});

test("évaluation : réponses valides et retour pour chaque choix", () => {
  assert.equal(QUIZ.length, 12);
  assert.ok(PASS < QUIZ.length);
  for (const q of QUIZ) {
    assert.ok(q.choices[q.answer], q.id);
    assert.ok(q.choices.every((c) => c.why.length > 10), q.id);
    assert.ok(SKILLS[q.skill], q.id);
  }
});

test("exercices : niveaux croissants, indices décroissants, erreurs prévues distinctes de la réponse", () => {
  EXERCISES.forEach((e, i) => {
    if (i) assert.ok(e.level >= EXERCISES[i - 1].level && e.hints.length <= EXERCISES[i - 1].hints.length, e.id);
    if (e.kind === "nombre") assert.ok(!(String(e.answer) in e.mistakes), e.id);
    if (e.kind === "choix") assert.ok(e.choices[e.answer], e.id);
  });
  assert.equal(parseInt("00010110", 2), 22);
});

test("liens en https, langue indiquée, français d'abord", () => {
  assert.ok(LINKS.every((l) => l.url.startsWith("https://")));
  assert.equal(LINKS.map((l) => l.lang).join(), [...LINKS.map((l) => l.lang)].sort().reverse().join());
});

test("laboratoire : chaque défi a une solution acceptée", () => {
  const solutions: Record<string, string> = {
    d1: CHALLENGES[0].start,
    d2: "METTRE A 9\nECRIRE A 3\nMETTRE A 0\nLIRE B 3\nAFFICHER B",
    d3: "METTRE A 5\ndebut:\nAFFICHER A\nSI_ZERO A fin\nENLEVER A 1\nALLER debut\nfin:\nSTOP",
    d4: "METTRE A 0\nMETTRE B 7\nencore:\nSI_ZERO B fin\nAJOUTER A 6\nENLEVER B 1\nALLER encore\nfin:\nAFFICHER A",
  };
  for (const c of CHALLENGES) {
    const s = run(solutions[c.id]);
    assert.deepEqual(s.output, c.expected, c.id);
    assert.ok(c.mustUse.every((u) => s.used.includes(u)), c.id);
    if (c.id !== "d1") assert.notDeepEqual(run(c.start).output, c.expected, `${c.id} ne doit pas être déjà résolu`);
  }
});

test("laboratoire : erreur lisible avec sa ligne", () => {
  const r = labo.load("METTRE A 1\nMULTIPLIER A 2");
  assert.ok(!r.ok && r.line === 2 && r.message.includes("MULTIPLIER"));
});

test("mini-Internet : TCP rend le message complet, accents compris ; les liens existent", () => {
  const msg = "Où est « Zinder » ? Écris-moi à midi.";
  for (let seed = 0; seed < 50; seed++) {
    const r = labo.send(msg, 0, 10, true, seed) as NetResult;
    assert.equal(r.received.join(""), msg);
    for (let i = 1; i < r.path.length; i++) assert.ok(NET_LINKS.some(([a, b]) => (a === r.path[i] && b === r.path[i - 1]) || (b === r.path[i] && a === r.path[i - 1])));
    assert.equal(r.latency, r.path.slice(1).reduce((t, n, i) => t + NET_LINKS.find(([a, b]) => (a === n && b === r.path[i]) || (b === n && a === r.path[i]))![2], 0));
  }
});

test("le test de vitesse fait le même calcul en Rust et en JavaScript", () => {
  for (const n of [0, 1, 1000, 123456]) assert.equal(labo.calcul(n), calculJs(n));
});

test("professeur : l'aide diminue quand la maîtrise monte", () => {
  const d = { selfChecks: {}, quizzes: {} } as unknown as AppData;
  assert.equal(helpLevel(d), 0);
  d.quizzes["c01-quiz"] = [{ score: 7, total: 12, at: "", wrong: ["q3"] }];
  assert.equal(helpLevel(d), 1);
  assert.ok(buildPrompt(d, "octets", "").includes(QUIZ[2].q));
  d.quizzes["c01-quiz"].push({ score: 10, total: 12, at: "", wrong: [] });
  assert.equal(helpLevel(d), 2);
});
