"use client";

import { useState } from "react";
import type { GermanLesson } from "@/content/programme/types";
import { wordQuiz } from "@/lib/reponses";
import { addQuizAttempt, useData } from "@/lib/store";

export function TestMots({ id, words, seed }: { id: string; words: GermanLesson["words"]; seed: number }) {
  const tries = useData().quizzes[id] ?? [];
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const quiz = wordQuiz(words, seed * 100 + round);
  const score = quiz.filter((q) => picked[q.id] === q.answer).length;
  const left = quiz.length - Object.keys(picked).length;
  return (
    <div>
      {tries.length > 0 && !done && <p className="mb-3 text-sm text-slate-500">Meilleur score : {Math.max(...tries.map((t) => t.score))} sur {quiz.length}</p>}
      <ol className="space-y-4">
        {quiz.map((q, n) => (
          <li key={q.id}>
            <fieldset disabled={done}>
              <legend>{n + 1}. {q.fr}</legend>
              <div className="mt-1 grid grid-cols-2 gap-2 md:grid-cols-4">
                {q.choices.map((c, i) => {
                  const sel = picked[q.id] === i;
                  const color = done && i === q.answer ? "border-emerald-600 font-bold" : done && sel ? "border-rose-600 line-through" : sel ? "border-indigo-600 font-bold" : "border-slate-300 dark:border-slate-600";
                  return <button key={c} type="button" lang="de" aria-pressed={sel} onClick={() => setPicked({ ...picked, [q.id]: i })} className={`min-h-11 rounded-xl border-2 px-2 py-1 text-sm break-words ${color}`}>{c}</button>;
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {done ? (
          <>
            <p role="status" className="text-lg font-bold">{score} sur {quiz.length}</p>
            <button type="button" className="btn-ghost min-h-11" onClick={() => { setRound(round + 1); setPicked({}); setDone(false); }}>Nouveau test</button>
          </>
        ) : (
          <button type="button" className="btn-primary min-h-11" disabled={left > 0} onClick={() => { addQuizAttempt(id, { score, total: quiz.length, wrong: quiz.filter((q) => picked[q.id] !== q.answer).map((q) => q.fr) }); setDone(true); }}>
            {left > 0 ? `Encore ${left} mot${left > 1 ? "s" : ""}` : "Corriger"}
          </button>
        )}
      </div>
    </div>
  );
}
