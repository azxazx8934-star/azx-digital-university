"use client";

import Link from "next/link";
import { useState } from "react";
import { getWeek } from "@/content/formation";
import { quizId } from "@/content/types";
import { addQuizAttempt, toggleSelfCheck, useData } from "@/lib/store";
import { VerifyBadge } from "@/components/ui";

function verdict(p: number) {
  if (p >= 0.85) return "Très bonne compréhension : tu peux passer à la suite.";
  if (p >= 0.7) return "Acquis satisfaisants : révise les notions qui restent floues.";
  if (p >= 0.5) return "Compréhension partielle : refais les exemples et exercices.";
  return "Reprends le cours progressivement avant de continuer.";
}

export function QuizView({ num }: { num: number }) {
  const w = getWeek(num)!;
  const d = useData();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const attempts = d.quizzes[quizId(num)] ?? [];
  const score = w.quiz.filter((q) => answers[q.id] === q.answer).length;
  const all = w.quiz.every((q) => answers[q.id] !== undefined);

  function submit() {
    setSubmitted(true);
    addQuizAttempt(quizId(num), {
      score,
      total: w.quiz.length,
      wrong: w.quiz.filter((q) => answers[q.id] !== q.answer).map((q) => q.id),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retry() {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/formation/${num}`} className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Semaine {num} · {w.title}</Link>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm text-slate-500">{w.code}</span>
          <VerifyBadge source={w.source} />
        </div>
        <h1 className="mt-1 text-2xl font-bold">Évaluation — semaine {num}</h1>
        {attempts.length > 0 && (
          <p className="mt-1 text-sm text-slate-500">
            {attempts.length} tentative{attempts.length > 1 ? "s" : ""} · dernière : {attempts[attempts.length - 1].score}/{attempts[attempts.length - 1].total}
          </p>
        )}
      </div>

      {submitted && (
        <div className="card border-indigo-300 dark:border-indigo-500/40">
          <p className="text-3xl font-bold">{score} / {w.quiz.length}</p>
          <p className="mt-1">{verdict(score / w.quiz.length)}</p>
          <p className="mt-2 text-xs text-slate-500">Ne confonds pas réussite au questionnaire et maîtrise pratique : il faut savoir refaire les tâches sur ton ordinateur.</p>
          <button className="btn-ghost mt-3" onClick={retry}>Recommencer</button>
        </div>
      )}

      <ol className="space-y-4">
        {w.quiz.map((q, qi) => {
          const chosen = answers[q.id];
          return (
            <li key={q.id} className="card">
              <fieldset>
                <legend className="font-medium">{qi + 1}. {q.q}</legend>
                <div className="mt-3 space-y-2">
                  {q.choices.map((c, ci) => {
                    const isRight = ci === q.answer;
                    const isChosen = chosen === ci;
                    let cls = "border-slate-200 dark:border-slate-700";
                    if (submitted && isRight) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10";
                    else if (submitted && isChosen) cls = "border-rose-500 bg-rose-50 dark:bg-rose-500/10";
                    else if (isChosen) cls = "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15";
                    return (
                      <label key={ci} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm ${cls}`}>
                        <input
                          type="radio"
                          name={q.id}
                          className="mt-0.5 accent-indigo-600"
                          checked={isChosen}
                          disabled={submitted}
                          onChange={() => setAnswers((a) => ({ ...a, [q.id]: ci }))}
                        />
                        <span>{c}</span>
                      </label>
                    );
                  })}
                </div>
                {submitted && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300"><strong>{chosen === q.answer ? "✓ Juste." : "✗ À revoir."}</strong> {q.explain}</p>}
              </fieldset>
            </li>
          );
        })}
      </ol>

      {!submitted && (
        <button className="btn-primary w-full sm:w-auto" disabled={!all} onClick={submit}>
          {all ? "Corriger mes réponses" : `Réponds à toutes les questions (${Object.keys(answers).length}/${w.quiz.length})`}
        </button>
      )}

      {w.openQuestions && <OpenQuestions items={w.openQuestions} />}

      {w.selfCheck && (
        <section className="card">
          <h2 className="font-semibold">À faire avant de passer au chapitre suivant</h2>
          <ul className="mt-2 space-y-1">
            {w.selfCheck.map((s, i) => {
              const id = `s${String(num).padStart(2, "0")}-check-${i + 1}`;
              return (
                <li key={id}>
                  <label className="flex cursor-pointer items-start gap-2 text-sm">
                    <input type="checkbox" className="mt-1 accent-indigo-600" checked={!!d.selfChecks[id]} onChange={(e) => toggleSelfCheck(id, e.target.checked)} />
                    {s}
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function OpenQuestions({ items }: { items: { q: string; answer: string }[] }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <section className="card">
      <h2 className="font-semibold">Exercices de compréhension (réponse écrite)</h2>
      <p className="mt-1 text-sm text-slate-500">Écris ta réponse dans ton cahier, puis compare. Une formulation différente est acceptable si l&apos;idée est correcte.</p>
      <ol className="mt-3 space-y-3">
        {items.map((it, i) => (
          <li key={i} className="text-sm">
            <p className="font-medium">{i + 1}. {it.q}</p>
            <button type="button" className="mt-1 text-xs text-indigo-600 hover:underline dark:text-indigo-400" onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))} aria-expanded={!!open[i]}>
              {open[i] ? "Masquer la correction" : "Voir la correction"}
            </button>
            {open[i] && <p className="mt-1 rounded-lg bg-emerald-50 p-2 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-200">{it.answer}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
