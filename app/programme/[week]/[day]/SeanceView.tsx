"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Girafe } from "@/components/Girafe";
import { Markdown } from "@/components/Markdown";
import { Mots } from "@/components/programme/Mots";
import { Questions } from "@/components/programme/Questions";
import { TestMots } from "@/components/programme/TestMots";
import { VerifyBadge } from "@/components/ui";
import type { Block, Session } from "@/content/programme";
import { autoDone, blockDone, blockKey, blocksDone, scoreKey } from "@/lib/programme";
import { toggleSelfCheck, useData } from "@/lib/store";

export function SeanceView({ session: s, next, prev }: { session: Session; next?: string; prev?: string }) {
  const d = useData();
  const done = blocksDone(d, s);
  const finished = done === s.blocks.length;
  const content: Partial<Record<Block["id"], ReactNode>> = {
    allemand: s.german ? (
      <>
        <Part title="Les mots"><Mots words={s.german.words} /></Part>
        <Part title="La règle"><Markdown text={s.german.rule} /></Part>
        <Part title="Les questions"><Questions id={scoreKey(s.id, "allemand")} items={s.german.questions} lang="de" /></Part>
        <Part title="À l'oral"><p>{s.german.speak}</p></Part>
      </>
    ) : s.review ? (
      <>
        <Part title="Les mots de la semaine" fold><Mots words={s.review.words} /></Part>
        <Part title="Le test"><TestMots id={scoreKey(s.id, "allemand")} words={s.review.words} seed={s.week.num} /></Part>
        <Part title="Ta mission"><p>{s.review.mission}</p></Part>
      </>
    ) : null,
    second: (
      <>
        <Part title="L'explication"><Markdown text={s.extra.course} /></Part>
        <Part title="Les questions"><Questions id={scoreKey(s.id, "second")} items={s.extra.questions} /></Part>
        <Part title="À faire">
          <ol className="list-decimal space-y-1 pl-5">{s.extra.todo.map((t) => <li key={t}>{t}</li>)}</ol>
        </Part>
      </>
    ),
  };

  return (
    <article className="space-y-5">
      <header>
        <Link href="/programme" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Mon programme</Link>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500">Séance {s.num} sur 72, semaine {s.week.num}, jour {s.day.num} <VerifyBadge source="a-verifier" /></div>
        <h1 className="mt-1 text-2xl text-balance md:text-3xl">{s.day.title}</h1>
      </header>

      <section className="card">
        <h2>À la fin des 3 heures, tu sauras</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>{s.main.goal}</li>
          <li>{s.german?.goal ?? `Retrouver au moins 10 mots d'allemand sur 12, puis réussir la mission « ${s.review?.title} ».`}</li>
          <li>{s.extra.goal}</li>
        </ul>
        <ol className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
          {s.blocks.map((b) => (
            <li key={b.id}>
              <a href={`#${b.id}`} className={`flex min-h-14 flex-col justify-center rounded-xl border-2 px-3 py-1.5 leading-snug ${blockDone(d, s, b.id) ? "border-emerald-600" : "border-slate-200 dark:border-slate-700"}`}>
                <span className="font-bold">{blockDone(d, s, b.id) && "✓ "}{b.subject}</span>
                <span className="text-sm text-slate-500">{b.minutes} min</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {s.blocks.map((b) => {
        const auto = autoDone(d, s, b.id);
        const ok = blockDone(d, s, b.id);
        return (
          <section key={b.id} id={b.id} className="card scroll-mt-20">
            <p className="text-sm text-slate-500">{b.subject}, {b.minutes} min</p>
            <h2 className="!text-xl">{b.title}</h2>
            <ol className="mt-3 space-y-2">
              {b.tasks.map((t) => (
                <li key={t.text} className="flex gap-3">
                  <span className="w-14 shrink-0 text-sm leading-6 font-bold text-indigo-600 dark:text-indigo-300">{t.min} min</span>
                  <span className="min-w-0">{t.text}{t.href && <> <Link href={t.href} className="inline-block py-1 text-indigo-600 underline dark:text-indigo-300">{t.link}</Link></>}</span>
                </li>
              ))}
            </ol>
            {content[b.id]}
            <div className="mt-5 rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
              <p><strong>C&apos;est fini quand :</strong> {b.done}</p>
              <button type="button" disabled={auto} aria-pressed={ok} onClick={() => toggleSelfCheck(blockKey(s.id, b.id), !ok)} className={`mt-3 min-h-11 ${ok ? "btn-ghost" : "btn-primary"}`}>
                {auto ? "✓ Validé dans la leçon" : ok ? "✓ Terminé (annuler)" : "J'ai terminé ce bloc"}
              </button>
            </div>
          </section>
        );
      })}

      <section className="card flex items-center gap-4" role="status">
        <Girafe pose={finished ? "fete" : "lit"} className="w-24 shrink-0" />
        <div>
          <h2>{finished ? "Séance terminée" : `${done} bloc${done > 1 ? "s" : ""} sur ${s.blocks.length}`}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">{finished ? "Bravo. Repose-toi, la suite t'attend." : "Tu peux t'arrêter entre deux blocs et reprendre plus tard : tout est gardé."}</p>
        </div>
      </section>

      <nav className="flex flex-wrap justify-between gap-2" aria-label="Autres séances">
        {prev ? <Link className="btn-ghost min-h-11" href={prev}>← Séance {s.num - 1}</Link> : <span />}
        {next && <Link className={`${finished ? "btn-primary" : "btn-ghost"} min-h-11`} href={next}>Séance {s.num + 1} →</Link>}
      </nav>
    </article>
  );
}

function Part({ title, fold, children }: { title: string; fold?: boolean; children: ReactNode }) {
  if (fold) return <details className="mt-5"><summary className="min-h-11 cursor-pointer py-2 font-bold">{title}</summary>{children}</details>;
  return <div className="mt-5 border-t border-slate-200 pt-3 dark:border-slate-700"><h3 className="mb-1">{title}</h3>{children}</div>;
}
