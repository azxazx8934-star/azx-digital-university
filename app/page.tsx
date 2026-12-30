"use client";

import Link from "next/link";
import { useData, useHydrated, setLastSeenChangelog } from "@/lib/store";
import { bestStreak, counts, pct, streak, weekActivity, todayLesson, bestQuiz } from "@/lib/progress";
import { getLesson, WEEKS, MONTHS } from "@/content/formation";
import { CHANGELOG } from "@/content/changelog";
import { ProgressBar, StateBadge, VerifyBadge } from "@/components/ui";
import { COURSE } from "@/content/cours/ordinateur-internet";
import { courseProgress } from "@/lib/cours";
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
  const today = todayLesson(d);
  const last = d.lastLessonId ? getLesson(d.lastLessonId) : undefined;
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
          <p className="text-sm text-blue-100">{cours.done === 0 ? "Ton premier cours interactif" : cours.passed ? "Évaluation validée" : "Ton cours en cours"}</p>
          <h2 className="text-lg text-balance md:text-xl">{COURSE.title}</h2>
          <div className="mt-3 flex items-center gap-3">
            <ProgressBar value={pct(cours.done, cours.total)} className="!bg-white/25 [&>div]:!bg-amber-400" />
            <span className="shrink-0 text-sm">{cours.done} sur {cours.total}</span>
          </div>
          <Link className="btn-primary mt-4 min-h-11 self-start !px-6 !text-base" href={`${COURSE.href}#etape-${cours.next}`}>{cours.done === 0 ? "Commencer" : cours.done === cours.total ? "Revoir" : `Continuer à l'étape ${cours.next}`}</Link>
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
      </div>

      <section>
        <div className="flex items-baseline justify-between">
          <h2>Mes matières</h2>
          <Link href="/cursus" className="text-sm text-indigo-600 underline dark:text-indigo-300">Tout voir</Link>
        </div>
        <ul className="mt-2 grid gap-2.5 md:grid-cols-2">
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

      <div className="card">
        <div className="flex items-baseline justify-between">
          <h2 className="font-semibold">Formation 3 mois</h2>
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
