"use client";

import Link from "next/link";
import { MONTHS, MONTH_PROJECTS, WEEKS, deliverableId } from "@/content/formation";
import { lessonId } from "@/content/types";
import { useData, toggleDeliverable } from "@/lib/store";
import { bestQuiz, counts, pct } from "@/lib/progress";
import { PageTitle, ProgressBar, VerifyBadge } from "@/components/ui";

export function FormationOverview() {
  const d = useData();
  return (
    <div className="space-y-8">
      <PageTitle
        title="Toutes les leçons"
        sub="Les 72 leçons d'informatique, pour relire ou chercher une notion. Pour savoir quoi faire aujourd'hui, ouvre ton programme."
      />
      <Link href="/programme" className="btn-primary min-h-11">Ouvrir mon programme</Link>
      <div className="card text-sm text-slate-600 dark:text-slate-300">
        <strong className="text-slate-900 dark:text-white">Règle importante :</strong> ne cherche pas à mémoriser tout le cours d&apos;un seul coup. Lis, teste sur ton ordinateur, explique avec tes propres mots, puis réalise les exercices sans regarder la correction.
      </div>

      {MONTHS.map((m) => {
        const project = MONTH_PROJECTS.find((p) => p.month === m.num)!;
        return (
          <section key={m.num} id={`mois-${m.num}`} className="scroll-mt-20 space-y-3">
            <h2 className="text-lg font-bold">Mois {m.num} — {m.title}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {WEEKS.filter((w) => w.month === m.num).map((w) => {
                const ids = w.days.map((x) => lessonId(w.num, x.num));
                const c = counts(d, ids);
                const q = bestQuiz(d, w.num);
                return (
                  <Link key={w.num} href={`/formation/${w.num}`} className="card block transition hover:border-indigo-300 dark:hover:border-indigo-500/50">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">S{w.num} · {w.code}</span>
                      <VerifyBadge source={w.source} />
                    </div>
                    <p className="mt-1 font-semibold">{w.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-500">{w.notions}</p>
                    <ProgressBar value={pct(c.valide, c.total)} className="mt-3" />
                    <div className="mt-1 flex justify-between text-xs text-slate-500">
                      <span>{c.valide}/{c.total} validées · {c.consulte} consultées</span>
                      <span>{q ? `Quiz : ${q.score}/${q.total}` : "Quiz à passer"}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="card">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Projet de fin de mois {m.num}</p>
              <p className="font-semibold">{project.title}</p>
              <ul className="mt-2 space-y-1">
                {project.items.map((it, i) => {
                  const id = deliverableId(m.num, i);
                  return (
                    <li key={id}>
                      <label className="flex cursor-pointer items-start gap-2 text-sm">
                        <input type="checkbox" className="mt-1 accent-indigo-600" checked={!!d.deliverables[id]} onChange={(e) => toggleDeliverable(id, e.target.checked)} />
                        <span>{it}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              {m.num === 3 && <p className="mt-3 text-xs text-slate-500">Barème : objectif 70/100 minimum, et surtout savoir présenter et expliquer le travail (voir semaine 12, jour 6).</p>}
            </div>
          </section>
        );
      })}

      <div className="card text-sm text-slate-600 dark:text-slate-300">
        <p className="font-semibold text-slate-900 dark:text-white">Ce que nous ne ferons pas pendant ces 3 mois</p>
        <p className="mt-1">Python, bases de données, cloud, cybersécurité spécialisée et développement mobile viendront ensuite (voir le cursus de 3 ans). Une base solide sera plus utile qu&apos;une liste de notions survolées.</p>
      </div>
    </div>
  );
}
