"use client";

import Link from "next/link";
import { PageTitle, ProgressBar } from "@/components/ui";
import { GERMAN_LEVELS, GERMAN_LINKS, MONTHS, SESSIONS, germanTheme } from "@/content/programme";
import { WEEKS } from "@/content/formation";
import { pct } from "@/lib/progress";
import { blocksDone, currentSession, programmeProgress, sessionDone } from "@/lib/programme";
import { useData } from "@/lib/store";

export function ProgrammeView() {
  const d = useData();
  const p = programmeProgress(d);
  const now = currentSession(d);
  return (
    <div className="space-y-6">
      <PageTitle title="Mon programme" sub="72 séances de 3 heures, 6 jours par semaine pendant 12 semaines. Chaque séance te dit quoi faire, combien de temps, et quand c'est fini." pose="lit" />

      <section className="card">
        <p className="text-sm text-slate-500">À faire maintenant : séance {now.num}</p>
        <h2 className="!text-xl">{now.day.title}</h2>
        <p className="mt-1">{now.main.goal}</p>
        <ProgressBar value={pct(p.done, p.total)} className="mt-4" />
        <p className="mt-1 text-sm text-slate-500">{p.done} séance{p.done > 1 ? "s" : ""} terminée{p.done > 1 ? "s" : ""} sur {p.total}</p>
        <Link href={now.href} className="btn-primary mt-4 min-h-11">{blocksDone(d, now) ? "Continuer la séance" : "Commencer la séance"}</Link>
      </section>

      <section className="card">
        <h2>Une journée de 3 heures</h2>
        <ol className="mt-2 space-y-2">
          <li><strong>45 min, allemand.</strong> Des mots, une règle, cinq questions, puis tu parles.</li>
          <li><strong>90 min, séance principale.</strong> Informatique, puis création web et JavaScript.</li>
          <li><strong>35 min, seconde matière.</strong> Maths les jours 1 et 3, anglais les jours 2 et 4, sécurité ou esprit critique le jour 5, entreprise le jour 6.</li>
          <li><strong>10 min, bilan.</strong> Trois lignes dans ton carnet.</li>
        </ol>
        <p className="mt-3 text-sm text-slate-500">Un jour manqué ne se rattrape pas en doublant le lendemain : reprends simplement à la séance suivante. Commence le jour que tu veux, et garde un jour libre par semaine.</p>
      </section>

      {MONTHS.map((m) => (
        <section key={m.num} className="space-y-2">
          <h2>Mois {m.num} : {m.title}</h2>
          {WEEKS.filter((w) => w.month === m.num).map((w) => {
            const list = SESSIONS.filter((s) => s.week.num === w.num);
            const done = list.filter((s) => sessionDone(d, s)).length;
            return (
              <details key={`${w.num}-${now.week.num === w.num}`} open={now.week.num === w.num} className="card !p-0">
                <summary className="cursor-pointer p-4">
                  <span className="font-bold">Semaine {w.num} : {w.title}</span>
                  <span className="float-right text-sm text-slate-500">{done} sur 6</span>
                  <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">Allemand : {germanTheme(w.num)}</span>
                  <span className="block text-sm text-slate-600 dark:text-slate-300">But : {w.deliverable}</span>
                </summary>
                <ol className="border-t border-slate-200 dark:border-slate-700">
                  {list.map((s, i) => (
                    <li key={s.id} className="border-b border-slate-200 last:border-0 dark:border-slate-700">
                      <Link href={s.href} className="flex items-start gap-3 p-4">
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 text-sm font-bold ${sessionDone(d, s) ? "border-emerald-600 text-emerald-700 dark:text-emerald-400" : s === now ? "border-indigo-600 text-indigo-600 dark:text-indigo-300" : "border-slate-300 dark:border-slate-600"}`}>{sessionDone(d, s) ? "✓" : s.num}</span>
                        <span className="min-w-0 flex-1 leading-snug">
                          <span className="block font-bold">Jour {i + 1} : {s.day.title}</span>
                          <span className="block text-sm text-slate-600 dark:text-slate-300">{s.blocks[0].subject} : {s.blocks[0].title}</span>
                          <span className="block text-sm text-slate-600 dark:text-slate-300">{s.blocks[2].subject} : {s.blocks[2].title}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </details>
            );
          })}
        </section>
      ))}

      <section className="card">
        <h2>Ton chemin en allemand</h2>
        <p className="mt-1">À la fin de ce programme, tu auras fait 72 leçons de 45 minutes. Voici les repères du Goethe-Institut, qui organise les examens :</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {GERMAN_LEVELS.map((l) => <li key={l.level}><strong>{l.level} :</strong> entre {l.min} et {l.max} leçons au total{l.level === "A1" ? ", soit du quatrième au huitième mois à ce rythme." : ", soit entre 14 et 25 mois environ, sans longue pause. C'est le niveau normalement demandé pour une formation en entreprise."}</li>)}
        </ul>
        <ul className="mt-4 space-y-3">
          {GERMAN_LINKS.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer" className="font-bold text-indigo-600 underline dark:text-indigo-300">{l.title}</a><span className="block text-sm">{l.why}</span></li>)}
        </ul>
      </section>

      <p className="text-sm text-slate-500">Pour relire une leçon sans suivre le programme, ouvre <Link href="/formation" className="text-indigo-600 underline dark:text-indigo-300">toutes les leçons</Link>. Pour voir la suite, ouvre le <Link href="/cursus" className="text-indigo-600 underline dark:text-indigo-300">cursus de 3 ans</Link>.</p>
    </div>
  );
}
