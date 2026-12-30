"use client";

import { useState } from "react";
import { Girafe } from "@/components/Girafe";
import { COURSE_QUIZ, PASS, QUIZ, SKILLS } from "@/content/cours/ordinateur-internet";
import type { Skill } from "@/content/cours/types";
import { addQuizAttempt, useData } from "@/lib/store";

export function Evaluation({ goTo }: { goTo: (step: number) => void }) {
  const d = useData();
  const attempts = d.quizzes[COURSE_QUIZ] ?? [];
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const missing = QUIZ.length - Object.keys(picked).length;
  const score = QUIZ.filter((q) => picked[q.id] === q.answer).length;

  function submit() {
    addQuizAttempt(COURSE_QUIZ, { score, total: QUIZ.length, wrong: QUIZ.filter((q) => picked[q.id] !== q.answer).map((q) => q.id) });
    setDone(true);
    document.getElementById("cours-haut")?.scrollIntoView();
  }

  const bySkill = (Object.keys(SKILLS) as Skill[]).map((s) => {
    const qs = QUIZ.filter((q) => q.skill === s);
    return { s, ok: qs.filter((q) => picked[q.id] === q.answer).length, total: qs.length };
  });
  const weak = bySkill.filter((x) => x.ok < x.total).sort((a, b) => a.ok / a.total - b.ok / b.total);

  return (
    <div className="space-y-5">
      {!done && (
        <p>
          Douze questions, sans indice et sans IA. Il faut {PASS} bonnes réponses pour valider. Tu recevras une explication pour chaque erreur, puis un plan de révision.
          {attempts.length > 0 && ` Dernier essai : ${attempts[attempts.length - 1].score} sur ${attempts[attempts.length - 1].total}.`}
        </p>
      )}
      {done && (
        <section className="card" role="status">
          <Girafe pose={score >= PASS ? "fete" : "lit"} className="float-right mt-2 ml-3 w-28 md:w-36" />
          <p className="text-4xl font-bold">{score} <span className="text-xl font-normal text-slate-500">sur {QUIZ.length}</span></p>
          <p className="mt-1">{score === QUIZ.length ? "Sans faute. Tu peux passer au projet." : score >= PASS ? "Cours validé. Corrige quand même les points ci-dessous." : `Pas encore validé : il manque ${PASS - score} bonne${PASS - score > 1 ? "s" : ""} réponse${PASS - score > 1 ? "s" : ""}. C'est une étape normale.`}</p>
          <div className="mt-4 space-y-2">
            {bySkill.map((x) => (
              <div key={x.s} className="text-sm">
                <div className="flex justify-between gap-2"><span>{SKILLS[x.s].label}</span><span>{x.ok} / {x.total}</span></div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"><div className={x.ok === x.total ? "h-full bg-emerald-600" : "h-full bg-amber-500"} style={{ width: `${(x.ok / x.total) * 100}%` }} /></div>
              </div>
            ))}
          </div>
          {weak.length > 0 && (
            <div className="mt-4">
              <p className="font-semibold">Ton plan de révision, dans l&apos;ordre</p>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">{weak.map((x) => <li key={x.s}><strong>{SKILLS[x.s].label}.</strong> {SKILLS[x.s].review}</li>)}</ol>
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn-primary min-h-11" onClick={() => goTo(score >= PASS ? 9 : 2)}>{score >= PASS ? "Passer au projet" : "Revoir le cours"}</button>
            {weak.length > 0 && <button type="button" className="btn-ghost min-h-11" onClick={() => goTo(7)}>Demander au professeur</button>}
            <button type="button" className="btn-ghost min-h-11" onClick={() => { setPicked({}); setDone(false); }}>Refaire l&apos;évaluation</button>
          </div>
        </section>
      )}
      {QUIZ.map((q, n) => (
        <fieldset key={q.id} className="card" disabled={done}>
          <legend className="sr-only">Question {n + 1}</legend>
          <p className="font-semibold">{n + 1}. {q.q}</p>
          <div className="mt-3 grid gap-2">
            {q.choices.map((c, i) => {
              const sel = picked[q.id] === i;
              const good = done && i === q.answer;
              const bad = done && sel && !good;
              return (
                <label key={c.text} className={`flex min-h-11 items-start gap-3 rounded-xl border-2 px-3 py-2 ${good ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15" : bad ? "border-rose-600 bg-rose-50 dark:bg-rose-500/15" : sel ? "border-indigo-600" : "border-slate-300 dark:border-slate-600"} ${done ? "" : "cursor-pointer"}`}>
                  <input type="radio" name={q.id} checked={sel} onChange={() => setPicked({ ...picked, [q.id]: i })} className="mt-1 h-4 w-4 accent-indigo-600" />
                  <span>
                    {c.text}
                    {(good || bad) && <span className="mt-1 block text-sm"><strong>{good ? (sel ? "Juste. " : "Bonne réponse. ") : "Ton choix. "}</strong>{c.why}</span>}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
      {!done && (
        <button type="button" className="btn-primary min-h-12 w-full" disabled={missing > 0} onClick={submit}>
          {missing > 0 ? `Encore ${missing} question${missing > 1 ? "s" : ""}` : "Corriger mon évaluation"}
        </button>
      )}
    </div>
  );
}
