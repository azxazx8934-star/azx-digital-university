"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLesson, nextLesson, prevLesson } from "@/content/formation";
import { Markdown } from "@/components/Markdown";
import { StateBadge, VerifyBadge } from "@/components/ui";
import { markOpened, saveNote, setLessonState, useData, type LessonState } from "@/lib/store";

const STEPS: { state: LessonState; label: string; hint: string }[] = [
  { state: "consulte", label: "Consulté", hint: "J'ai lu la séance" },
  { state: "compris", label: "Compris", hint: "Je peux l'expliquer sans mes notes" },
  { state: "valide", label: "Validé", hint: "J'ai réussi les exercices sans regarder la correction" },
];

export function LessonView({ id }: { id: string }) {
  const lesson = getLesson(id)!;
  const { week, day } = lesson;
  const d = useData();
  const state = d.lessons[id]?.state;
  const prev = prevLesson(id);
  const next = nextLesson(id);

  useEffect(() => {
    markOpened(id);
  }, [id]);

  return (
    <article className="space-y-6">
      <div>
        <Link href={`/formation/${week.num}`} className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">
          ← Semaine {week.num} · {week.title}
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-500">{week.code} · Jour {day.num} / 6</span>
          <StateBadge state={state} />
          <VerifyBadge source={week.source} />
        </div>
        <h1 className="mt-1 text-2xl font-bold md:text-3xl">{day.title}</h1>
        <p className="mt-2 rounded-xl bg-slate-100 p-3 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
          <strong>Programme du jour :</strong> {day.plan}
        </p>
      </div>

      {day.sections.map((s) => (
        <section key={s.title} className="card">
          <h2 className="text-lg font-semibold">{s.title}</h2>
          <Markdown text={s.body} />
        </section>
      ))}

      {day.keyPoints.length > 0 && (
        <section className="card border-indigo-200 dark:border-indigo-500/30">
          <h2 className="font-semibold">À retenir</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {day.keyPoints.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </section>
      )}

      {day.exercises.map((ex) => (
        <Exercise key={ex.title} ex={ex} />
      ))}

      {day.videos && day.videos.length > 0 && (
        <section className="card">
          <h2 className="font-semibold">Vidéo ou ressource</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {day.videos.map((v) => (
              <li key={v.url}>
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline dark:text-indigo-400">{v.title}</a>
                {v.lang === "en" && <span className="ml-2 text-xs text-slate-500">(anglais : active les sous-titres)</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card">
        <h2 className="font-semibold">Où en es-tu ?</h2>
        <p className="mt-1 text-sm text-slate-500">Sois honnête : « Validé » veut dire que tu sais le refaire.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {STEPS.map((s) => {
            const on = state === s.state;
            return (
              <button
                key={s.state}
                type="button"
                aria-pressed={on}
                onClick={() => setLessonState(id, s.state)}
                className={`rounded-xl border p-3 text-left transition ${
                  on ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15" : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                }`}
              >
                <span className="block font-medium">{s.label}</span>
                <span className="block text-xs text-slate-500">{s.hint}</span>
              </button>
            );
          })}
        </div>
      </section>

      <NoteBox id={id} initial={d.notes[id]?.text ?? ""} />

      <Link className="btn-primary min-h-11 w-full" href={`/programme/${week.num}/${day.num}#principal`}>Revenir à ma séance de 3 h</Link>

      <nav className="flex flex-wrap justify-between gap-2">
        {prev ? (
          <Link className="btn-ghost" href={`/formation/${prev.week.num}/${prev.day.num}`}>← S{prev.week.num} J{prev.day.num}</Link>
        ) : (
          <span />
        )}
        {day.num === 6 ? (
          <Link className="btn-primary" href={`/formation/${week.num}/evaluation`}>Évaluation de la semaine →</Link>
        ) : next ? (
          <Link className="btn-ghost" href={`/formation/${next.week.num}/${next.day.num}`}>Leçon suivante →</Link>
        ) : null}
      </nav>
    </article>
  );
}

function Exercise({ ex }: { ex: { title: string; steps: string[]; correction?: string } }) {
  const [show, setShow] = useState(false);
  return (
    <section className="card">
      <p className="text-xs font-semibold tracking-wide text-emerald-600 uppercase dark:text-emerald-400">Pratique</p>
      <h2 className="font-semibold">{ex.title}</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
        {ex.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      {ex.correction && (
        <div className="mt-3">
          <button type="button" className="btn-ghost !py-1 text-xs" onClick={() => setShow((v) => !v)} aria-expanded={show}>
            {show ? "Masquer la correction" : "Voir la correction (après avoir essayé !)"}
          </button>
          {show && <p className="mt-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-200">{ex.correction}</p>}
        </div>
      )}
    </section>
  );
}

function NoteBox({ id, initial }: { id: string; initial: string }) {
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    if (saved) return;
    const t = setTimeout(() => {
      saveNote(id, text);
      setSaved(true);
    }, 800);
    return () => clearTimeout(t);
  }, [text, saved, id]);
  return (
    <section className="card">
      <div className="flex items-baseline justify-between">
        <h2 className="font-semibold">Mes notes</h2>
        <span className="text-xs text-slate-500">{saved ? "Enregistré" : "Enregistrement…"}</span>
      </div>
      <p className="mt-1 text-xs text-slate-500">Mots techniques, explications avec tes mots, erreurs rencontrées, questions pour la prochaine séance.</p>
      <label htmlFor={`note-${id}`} className="sr-only">Mes notes</label>
      <textarea
        id={`note-${id}`}
        className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 bg-transparent p-3 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSaved(false);
        }}
      />
    </section>
  );
}
