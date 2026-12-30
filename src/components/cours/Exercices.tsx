"use client";

import { useState } from "react";
import { EXERCISES, exerciseKey } from "@/content/cours/ordinateur-internet";
import type { CourseExercise } from "@/content/cours/types";
import { toggleSelfCheck, useData } from "@/lib/store";

const LEVELS = { 1: "Niveau 1, découvrir", 2: "Niveau 2, appliquer", 3: "Niveau 3, combiner", 4: "Niveau 4, sans aide" };
const SHUFFLE = [3, 0, 5, 2, 1, 4];

export function Exercices() {
  const d = useData();
  const done = EXERCISES.filter((e) => d.selfChecks[exerciseKey(e.id)]).length;
  return (
    <div className="space-y-5">
      <p>{done} exercice{done > 1 ? "s" : ""} réussi{done > 1 ? "s" : ""} sur {EXERCISES.length}. Les indices diminuent à chaque niveau : au niveau 4, tu travailles seul, comme chez un client.</p>
      {EXERCISES.map((e, i) => (
        <div key={e.id}>
          {EXERCISES[i - 1]?.level !== e.level && <h3 className="mb-2 text-base font-bold">{LEVELS[e.level]}</h3>}
          <Exercise ex={e} solved={!!d.selfChecks[exerciseKey(e.id)]} />
        </div>
      ))}
    </div>
  );
}

function Exercise({ ex, solved }: { ex: CourseExercise; solved: boolean }) {
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [hints, setHints] = useState(0);
  const [tries, setTries] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  function answer(ok: boolean, text: string) {
    setFeedback({ ok, text });
    if (!ok) setTries(tries + 1);
    if (ok && !solved && !showSolution) toggleSelfCheck(exerciseKey(ex.id), true);
  }

  return (
    <section className="card">
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-semibold">{ex.title}</h4>
        {solved && <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-sm text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">Réussi</span>}
      </div>
      <p className="mt-1">{ex.q}</p>
      <div className="mt-3">
        {ex.kind === "choix" && <Choix ex={ex} answer={answer} />}
        {ex.kind === "nombre" && <Nombre ex={ex} answer={answer} />}
        {ex.kind === "ordre" && <Ordre ex={ex} answer={answer} />}
      </div>
      {feedback && (
        <p key={`${tries}-${feedback.ok}`} role="status" className={`${feedback.ok ? "azx-juste" : "azx-faux"} mt-3 rounded-xl p-3 text-sm ${feedback.ok ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200" : "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200"}`}>
          <strong>{feedback.ok ? "Juste. " : "Pas encore. "}</strong>{feedback.text}
        </p>
      )}
      {ex.hints.slice(0, hints).map((h, i) => (
        <p key={h} className="mt-2 rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800/60"><strong>Indice {i + 1}.</strong> {h}</p>
      ))}
      <div className="mt-3 flex flex-wrap gap-2">
        {hints < ex.hints.length && !feedback?.ok && <button type="button" className="btn-ghost min-h-11" onClick={() => setHints(hints + 1)}>Un indice ({ex.hints.length - hints} restant{ex.hints.length - hints > 1 ? "s" : ""})</button>}
        {(tries >= 2 || feedback?.ok) && !showSolution && <button type="button" className="btn-ghost min-h-11" onClick={() => setShowSolution(true)}>Voir la correction</button>}
      </div>
      {showSolution && <p className="mt-2 text-sm"><strong>Correction.</strong> {ex.solution}{!solved && " Reviens demain refaire cet exercice sans regarder : il sera compté comme réussi à ce moment-là."}</p>}
    </section>
  );
}

type Answer = (ok: boolean, text: string) => void;

function Choix({ ex, answer }: { ex: Extract<CourseExercise, { kind: "choix" }>; answer: Answer }) {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div className="grid gap-2">
      {ex.choices.map((c, i) => (
        <button key={c.text} type="button" aria-pressed={sel === i} onClick={() => { setSel(i); answer(i === ex.answer, c.why); }}
          className={`min-h-11 rounded-xl border-2 px-4 py-2 text-left ${sel === i ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-500/15" : "border-slate-300 hover:border-slate-400 dark:border-slate-600"}`}>{c.text}</button>
      ))}
    </div>
  );
}

function Nombre({ ex, answer }: { ex: Extract<CourseExercise, { kind: "nombre" }>; answer: Answer }) {
  const [v, setV] = useState("");
  return (
    <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => {
      e.preventDefault();
      const n = Number(v.trim().replace(/\s/g, "").replace(",", "."));
      if (v.trim() === "" || Number.isNaN(n)) return answer(false, "Écris un nombre, sans mot ni unité.");
      if (n === ex.answer) return answer(true, ex.solution);
      answer(false, ex.mistakes[String(n)] ?? (n > ex.answer ? "C'est trop grand. Refais le calcul étape par étape sur une feuille." : "C'est trop petit. Refais le calcul étape par étape sur une feuille."));
    }}>
      <input id={`rep-${ex.id}`} aria-label={`Ta réponse : ${ex.title}`} inputMode="decimal" autoComplete="off" value={v} onChange={(e) => setV(e.target.value)} className="h-11 w-32 rounded-xl border border-slate-300 bg-transparent px-3 text-base dark:border-slate-600" />
      {ex.unit && <span>{ex.unit}</span>}
      <button type="submit" className="btn-primary min-h-11">Vérifier</button>
    </form>
  );
}

function Ordre({ ex, answer }: { ex: Extract<CourseExercise, { kind: "ordre" }>; answer: Answer }) {
  const [order, setOrder] = useState(SHUFFLE.filter((i) => i < ex.items.length));
  function move(i: number, by: number) {
    const next = [...order];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    setOrder(next);
  }
  function check() {
    const bad = order.findIndex((x, i) => x !== i);
    if (bad < 0) return answer(true, ex.solution);
    if (bad === 0) return answer(false, `La première étape n'est pas « ${ex.items[order[0]]} ». Que fait le navigateur juste après ton appui ?`);
    answer(false, `${bad === 1 ? "La première étape est bonne" : `Les ${bad} premières étapes sont bonnes`}. L'erreur commence à la position ${bad + 1}.`);
  }
  return (
    <div>
      <ol className="space-y-2">
        {order.map((x, i) => (
          <li key={x} className="flex items-center gap-2 rounded-xl border border-slate-300 p-2 dark:border-slate-600">
            <span className="w-6 text-center font-bold">{i + 1}</span>
            <span className="flex-1 text-sm">{ex.items[x]}</span>
            <button type="button" className="btn-ghost h-11 w-11 !px-0" aria-label={`Monter : ${ex.items[x]}`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
            <button type="button" className="btn-ghost h-11 w-11 !px-0" aria-label={`Descendre : ${ex.items[x]}`} disabled={i === order.length - 1} onClick={() => move(i, 1)}>↓</button>
          </li>
        ))}
      </ol>
      <button type="button" className="btn-primary mt-3 min-h-11" onClick={check}>Vérifier l&apos;ordre</button>
    </div>
  );
}
