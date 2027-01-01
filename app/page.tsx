"use client";

import Link from "next/link";
import { useData, useHydrated, setLastSeenChangelog } from "@/lib/store";
import { bestStreak, counts, pct, streak, weekActivity, bestQuiz } from "@/lib/progress";
import { WEEKS } from "@/content/formation";
import { CHANGELOG } from "@/content/changelog";
import { ProgressBar } from "@/components/ui";
import { courseProgress } from "@/lib/cours";
import { blockDone, blocksDone, currentSession, programmeProgress } from "@/lib/programme";
import { MotionNotice } from "@/components/Mouvement";
import { SceneAccueil } from "@/components/SceneAccueil";
import { Girafe } from "@/components/Girafe";
import { Icon, type IconName } from "@/components/Icon";
import { DEPARTMENTS, YEARS } from "@/content/curriculum";
import { NewsPreview } from "@/components/NewsPreview";

/** Les matières qui ont déjà un cours interactif passent en premier. */
const MATIERES = DEPARTMENTS.map((x) => ({ x, cours1: YEARS[0].modules.find((m) => m.dept === x.id) })).sort((a, b) => Number(!!b.cours1?.href) - Number(!!a.cours1?.href));

export default function Dashboard() {
  const d = useData();
  const hydrated = useHydrated();
  const c = counts(d);
  const today = currentSession(d);
  const prog = programmeProgress(d);
  const s = streak(d);
  const cours = courseProgress(d);
  const unseen = d.lastSeenChangelog ? CHANGELOG.slice(0, CHANGELOG.findIndex((x) => x.id === d.lastSeenChangelog)) : CHANGELOG;
  const quizzesDone = WEEKS.filter((w) => bestQuiz(d, w.num)).length;

  const week = weekActivity(d, hydrated ? new Date() : new Date(0));
  const top = Math.max(1, ...week.map((x) => x.count));
  const tampons: { label: string; icon: IconName; ok: boolean; color: string; tilt: number }[] = [
    { label: "Première étape", icon: "accueil", ok: cours.done > 0, color: "text-green-700 dark:text-green-400", tilt: -8 },
    { label: "3 jours d'affilée", icon: "soleil", ok: bestStreak(d) >= 3, color: "text-amber-700 dark:text-amber-400", tilt: 6 },
    { label: "Séance validée", icon: "formation", ok: c.valide > 0, color: "text-cyan-600 dark:text-sky-300", tilt: -4 },
    { label: "Quiz passé", icon: "carnet", ok: quizzesDone > 0, color: "text-green-700 dark:text-green-400", tilt: 9 },
    { label: "Évaluation réussie", icon: "cours", ok: cours.passed, color: "text-indigo-600 dark:text-indigo-400", tilt: -7 },
    { label: "Cours terminé", icon: "cursus", ok: cours.done === cours.total, color: "text-cyan-600 dark:text-sky-300", tilt: 5 },
  ];
  const gagnes = tampons.filter((t) => t.ok).length;

  return (
    <div className="space-y-6">
      <div className="!mb-0 flex items-end justify-between gap-2 pr-2 md:pr-10">
        <div className="pb-5">
          <h1 className="text-3xl md:text-4xl">Bonjour Azx</h1>
          <p className="text-slate-600 dark:text-slate-300">Apprendre. Construire. Maîtriser.</p>
        </div>
        <Girafe pose={cours.passed ? "fete" : "salut"} className="w-32 shrink-0 md:w-40" />
      </div>

      <section className="relative overflow-hidden rounded-[18px] bg-[var(--menu)] text-white md:grid md:grid-cols-2">
        <div className="bg-slate-100 dark:bg-slate-800"><SceneAccueil /></div>
        <div className="flex flex-col justify-center p-5">
          <p className="text-sm text-blue-100">Séance {today.num} sur {prog.total}, semaine {today.week.num}, jour {today.day.num}</p>
          <h2 className="text-lg text-balance md:text-xl">{today.day.title}</h2>
          <p className="mt-1 text-sm text-blue-100">{today.main.goal}</p>
          <div className="mt-3 flex items-center gap-3">
            <ProgressBar value={pct(prog.done, prog.total)} className="!bg-white/25 [&>div]:!bg-amber-400" />
            <span className="shrink-0 text-sm">{prog.done} sur {prog.total}</span>
          </div>
          <Link className="btn-primary mt-4 min-h-11 self-start !px-6 !text-base" href={today.href}>{blocksDone(d, today) ? "Continuer ma séance" : "Commencer ma séance"}</Link>
        </div>
      </section>
      <MotionNotice />

      {unseen.length > 0 && (
        <div className="card flex items-start justify-between gap-3 !py-4">
          <div>
            <p className="text-sm font-bold text-indigo-600 dark:text-indigo-300">Nouveau</p>
            <Link href={unseen[0].href} className="font-semibold hover:underline">{unseen[0].title}</Link>
            <p className="text-sm text-slate-600 dark:text-slate-300">{unseen[0].text}</p>
            {unseen.length > 1 && <Link href="/actualites" className="text-sm text-indigo-600 underline dark:text-indigo-300">Voir les {unseen.length} nouveautés</Link>}
          </div>
          <button className="btn-ghost min-h-11 shrink-0" onClick={() => setLastSeenChangelog(CHANGELOG[0].id)}>Vu</button>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <h2>Ma semaine</h2>
          <p><span className="text-4xl font-bold">{s}</span> jour{s > 1 ? "s" : ""} d&apos;affilée</p>
          <ul className="mt-3 grid grid-cols-7 gap-1.5" aria-label="Actions enregistrées chaque jour">
            {week.map((x, i) => (
              <li key={i} className="text-center text-sm">
                <span className="flex h-16 items-end rounded-md bg-slate-100 dark:bg-slate-800">
                  {x.count > 0 && <span className="azx-barre w-full rounded-md bg-cyan-600" style={{ height: `${Math.max(14, (x.count / top) * 100)}%`, animationDelay: `${0.3 + i * 0.07}s` }} />}
                </span>
                <span className={`mt-1 inline-grid h-6 w-6 place-items-center rounded-full ${x.today ? "bg-indigo-600 font-bold text-white" : ""}`}>{x.letter}</span>
                <span className="sr-only">{x.count} actions</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-slate-500">Hauteur : étapes, quiz et notes enregistrés.</p>
        </div>

        <div className="card md:col-span-2">
          <h2>Mes 3 heures d&apos;aujourd&apos;hui</h2>
          <ol className="mt-2 divide-y divide-slate-200 dark:divide-slate-700">
            {today.blocks.map((b) => (
              <li key={b.id}>
                <Link href={`${today.href}#${b.id}`} className="flex min-h-14 items-center gap-3 py-2">
                  <span className={`grid h-11 w-14 shrink-0 place-items-center rounded-xl border-2 text-sm font-bold ${blockDone(d, today, b.id) ? "border-emerald-600 text-emerald-700 dark:text-emerald-400" : "border-slate-300 dark:border-slate-600"}`}>{blockDone(d, today, b.id) ? "✓" : `${b.minutes} min`}</span>
                  <span className="min-w-0 flex-1 leading-snug"><span className="block font-bold">{b.subject}</span><span className="block text-sm text-slate-600 dark:text-slate-300">{b.title}</span></span>
                  <span aria-hidden className="text-xl text-slate-400">›</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <section>
        <div className="flex items-baseline justify-between">
          <h2>Mes matières</h2>
          <Link href="/cursus" className="text-sm text-indigo-600 underline dark:text-indigo-300">Tout voir</Link>
        </div>
        <Link href="/programme" className="card mt-2 flex items-center gap-3 !p-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-indigo-600 text-sm font-bold text-white">45 min</span>
          <span className="min-w-0 flex-1 leading-snug"><span className="block font-bold">Allemand</span><span className="block text-sm text-slate-500">Chaque jour, du début vers le niveau A1.</span></span>
          <span aria-hidden className="text-xl text-slate-400">›</span>
        </Link>
        <ul className="mt-2.5 grid gap-2.5 md:grid-cols-2">
          {MATIERES.map(({ x, cours1 }, i) => {
            return (
              <li key={x.id} className={i > 3 ? "hidden md:block" : ""}>
                <Link href={cours1?.href ?? "/cursus"} className="card flex items-center gap-3 !p-3">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-sm font-bold text-white ${x.color}`}>{x.share} %</span>
                  <span className="min-w-0 flex-1 leading-snug"><span className="block font-bold">{x.name}</span><span className="block text-sm text-slate-500">{cours1?.href ? "Cours disponible" : x.content}</span></span>
                  <span aria-hidden className="text-xl text-slate-400">›</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card">
        <div className="flex items-baseline justify-between">
          <h2>Mes tampons</h2>
          <span className="text-sm text-slate-500">{gagnes} sur {tampons.length}</span>
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-y-4 md:grid-cols-6">
          {tampons.map((t) => (
            <li key={t.label} className="flex flex-col items-center gap-1.5 text-center text-sm leading-tight">
              <span style={{ rotate: `${t.tilt}deg` }}><span className={`tampon ${t.ok ? `gagne ${t.color}` : ""}`}><Icon name={t.icon} className="h-7 w-7" /></span></span>
              <span className={t.ok ? "font-bold" : "text-slate-500"}>{t.label}<span className="sr-only">{t.ok ? " : gagné" : " : à gagner"}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <NewsPreview />
    </div>
  );
}
