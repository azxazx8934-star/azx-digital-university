"use client";

import Link from "next/link";
import { PageTitle, ProgressBar, VerifyBadge } from "@/components/ui";
import { COURSE, STEPS } from "@/content/cours/ordinateur-internet";
import { courseProgress, duration } from "@/lib/cours";
import { pct } from "@/lib/progress";
import { useData } from "@/lib/store";

export default function Cours() {
  const p = courseProgress(useData());
  return (
    <div className="space-y-6">
      <PageTitle title="Cours interactifs" sub="Chaque cours suit neuf étapes, de l'animation d'introduction au projet concret." pose="lit" />
      <section className="card">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">Cours pilote <VerifyBadge source={COURSE.source} /></div>
        <h2 className="mt-1 text-xl font-bold">{COURSE.title}</h2>
        <p className="mt-2">{COURSE.intro}</p>
        <ProgressBar value={pct(p.done, p.total)} className="mt-4" />
        <p className="mt-1 text-sm text-slate-500">{p.done} étape{p.done > 1 ? "s" : ""} sur {p.total}, {duration(STEPS.reduce((a, s) => a + s.minutes, 0))} au total{p.best !== undefined && `, meilleure évaluation ${p.best} sur 12`}</p>
        <Link className="btn-primary mt-4 min-h-11" href={`${COURSE.href}#etape-${p.next}`}>{p.done === 0 ? "Commencer" : p.done === p.total ? "Revoir le cours" : `Continuer à l'étape ${p.next}`}</Link>
      </section>
      <p className="text-sm text-slate-500">Les prochains cours seront construits sur ce modèle, après ton avis sur le cours pilote. Il est réparti sur la première semaine de <Link href="/programme" className="text-indigo-600 underline dark:text-indigo-400">ton programme</Link>.</p>
    </div>
  );
}
