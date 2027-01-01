"use client";

import { useState } from "react";
import type { Question } from "@/content/programme/types";
import { isRight } from "@/lib/reponses";
import { addQuizAttempt, useData } from "@/lib/store";

/** Questions à réponse courte, corrigées tout de suite. Le score est gardé dans la progression. */
export function Questions({ id, items, lang }: { id: string; items: Question[]; lang?: string }) {
  const last = useData().quizzes[id]?.at(-1);
  const [given, setGiven] = useState<string[]>(() => items.map(() => ""));
  const [checked, setChecked] = useState(false);
  const ok = items.map((q, i) => isRight(given[i], q.a));
  const score = ok.filter(Boolean).length;
  const empty = given.filter((g) => !g.trim()).length;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(true);
        addQuizAttempt(id, { score, total: items.length, wrong: items.flatMap((_, i) => (ok[i] ? [] : [`q${i + 1}`])) });
      }}
    >
      <ol className="space-y-3">
        {items.map((q, i) => (
          <li key={q.q}>
            <label className="block" htmlFor={`${id}-${i}`}>{i + 1}. {q.q}</label>
            <input
              id={`${id}-${i}`}
              value={given[i]}
              readOnly={checked}
              lang={lang}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              onChange={(e) => setGiven(given.map((g, j) => (j === i ? e.target.value : g)))}
              className={`mt-1 min-h-11 w-full rounded-xl border-2 bg-transparent px-3 text-base md:max-w-md ${checked ? (ok[i] ? "border-emerald-600" : "border-rose-600") : "border-slate-300 dark:border-slate-600"}`}
            />
            {checked && <p className="mt-1 text-sm">{ok[i] ? "Juste." : <>La réponse attendue : <strong lang={lang}>{q.a[0]}</strong></>}</p>}
          </li>
        ))}
      </ol>
      {checked ? (
        <div className="mt-4 flex flex-wrap items-center gap-3" role="status">
          <p className="text-lg font-bold">{score} sur {items.length}</p>
          <button type="button" className="btn-ghost min-h-11" onClick={() => { setGiven(items.map((q, i) => (ok[i] ? given[i] : ""))); setChecked(false); }}>{score < items.length ? "Corriger mes erreurs" : "Refaire"}</button>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button className="btn-primary min-h-11" disabled={empty === items.length}>Vérifier</button>
          {last && <p className="text-sm text-slate-500">Dernier essai : {last.score} sur {last.total}</p>}
        </div>
      )}
    </form>
  );
}
