"use client";

import Link from "next/link";
import { useData, setLastSeenChangelog } from "@/lib/store";
import { counts, pct, streak, todayLesson, bestQuiz } from "@/lib/progress";
import { getLesson, WEEKS, MONTHS } from "@/content/formation";
import { CHANGELOG } from "@/content/changelog";
import { ProgressBar, StateBadge, VerifyBadge } from "@/components/ui";
import { COURSE } from "@/content/cours/ordinateur-internet";
import { courseProgress } from "@/lib/cours";
import { MotionNotice } from "@/components/Mouvement";
import { SceneAccueil } from "@/components/SceneAccueil";
import { NewsPreview } from "@/components/NewsPreview";

export default function Dashboard() {
  const d = useData();
  const c = counts(d);
  const today = todayLesson(d);
  const last = d.lastLessonId ? getLesson(d.lastLessonId) : undefined;
  const s = streak(d);
  const cours = courseProgress(d);
  const unseen = d.lastSeenChangelog ? CHANGELOG.slice(0, CHANGELOG.findIndex((x) => x.id === d.lastSeenChangelog)) : CHANGELOG;
  const quizzesDone = WEEKS.filter((w) => bestQuiz(d, w.num)).length;

  return (
    <div className="space-y-6">
      <div className="grid items-center gap-2 md:grid-cols-[1fr_1.3fr]">
        <h1 className="text-3xl font-bold text-balance md:text-4xl">Apprendre. Construire. Maîtriser.</h1>
        <SceneAccueil />
      </div>
      <MotionNotice />

      {unseen.length > 0 && (
        <div className="card border-indigo-200 bg-indigo-50 dark:border-indigo-500/30 dark:bg-indigo-500/10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-300">Nouveau cours</p>
              {unseen.map((u) => (
                <div key={u.id} className="mt-1">
                  <Link href={u.href} className="font-semibold hover:underline">{u.title}</Link>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{u.text}</p>
                </div>
              ))}
            </div>
            <button className="btn-ghost shrink-0 !py-1 text-xs" onClick={() => setLastSeenChangelog(CHANGELOG[0].id)}>
              Vu
            </button>
          </div>
        </div>
      )}

      <div className="card">
        <p className="text-sm text-slate-500">Cours interactif</p>
        <h2 className="text-xl font-bold">{COURSE.title}</h2>
        <ProgressBar value={pct(cours.done, cours.total)} className="mt-3" />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-slate-500">{cours.done} étape{cours.done > 1 ? "s" : ""} sur {cours.total}{cours.passed && ", évaluation validée"}</span>
          <Link className="btn-primary" href={`${COURSE.href}#etape-${cours.next}`}>{cours.done === 0 ? "Commencer" : cours.done === cours.total ? "Revoir" : `Continuer à l'étape ${cours.next}`}</Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card md:col-span-2">
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Séance du jour</p>
          <p className="mt-1 text-sm text-slate-500">
            Semaine {today.week.num} · {today.week.code} · Jour {today.day.num}
          </p>
          <h2 className="mt-1 text-xl font-bold">{today.day.title}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{today.day.plan}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StateBadge state={d.lessons[today.id]?.state} />
            <VerifyBadge source={today.week.source} />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link className="btn-primary" href={`/formation/${today.week.num}/${today.day.num}`}>Commencer la séance</Link>
            {last && last.id !== today.id && (
              <Link className="btn-ghost" href={`/formation/${last.week.num}/${last.day.num}`}>
                Reprendre : S{last.week.num} J{last.day.num}
              </Link>
            )}
          </div>
          <p className="mt-4 text-xs text-slate-500">Rythme conseillé : 40 min de cours · 20 min de vidéo · 50 min de pratique · 10 min de révision.</p>
        </div>

        <div className="card flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Série</p>
            <p className="mt-1 text-4xl font-bold">{s} <span className="text-base font-normal text-slate-500">jour{s > 1 ? "s" : ""}</span></p>
            <p className="mt-1 text-sm text-slate-500">d&apos;activité d&apos;affilée</p>
          </div>
          <Link href="/carnet" className="btn-ghost mt-4">Écrire dans le carnet</Link>
        </div>
      </div>

      <div className="card">
        <div className="flex items-baseline justify-between">
          <h2 className="font-semibold">Progression — formation 3 mois</h2>
          <span className="text-sm text-slate-500">{c.total} séances</span>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Consultées", v: c.consulte, hint: "ouvertes au moins une fois" },
            { label: "Comprises", v: c.compris, hint: "tu peux l'expliquer" },
            { label: "Validées", v: c.valide, hint: "exercices réussis" },
          ].map((x) => (
            <div key={x.label}>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium">{x.label}</span>
                <span className="text-slate-500">{x.v} / {c.total}</span>
              </div>
              <ProgressBar value={pct(x.v, c.total)} className="mt-2" />
              <p className="mt-1 text-xs text-slate-500">{x.hint}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Lire n&apos;est pas maîtriser : seule l&apos;étape « Validée » compte comme compétence acquise. Quiz passés : {quizzesDone} / 12.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {MONTHS.map((m) => {
          const weeks = WEEKS.filter((w) => w.month === m.num);
          const ids = weeks.flatMap((w) => w.days.map((dd) => `s${String(w.num).padStart(2, "0")}-j${dd.num}`));
          const mc = counts(d, ids);
          return (
            <Link key={m.num} href={`/formation#mois-${m.num}`} className="card transition hover:border-indigo-300 dark:hover:border-indigo-500/50">
              <p className="text-xs text-slate-500">Mois {m.num}</p>
              <p className="font-semibold">{m.title}</p>
              <ProgressBar value={pct(mc.valide, mc.total)} className="mt-3" />
              <p className="mt-1 text-xs text-slate-500">{mc.valide} / {mc.total} validées</p>
            </Link>
          );
        })}
      </div>

      <NewsPreview />
    </div>
  );
}
