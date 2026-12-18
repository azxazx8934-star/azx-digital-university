import type { Metadata } from "next";
import Link from "next/link";
import { DEPARTMENTS, METHOD_STEPS, YEARS } from "@/content/curriculum";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Cursus 3 ans" };

const dept = Object.fromEntries(DEPARTMENTS.map((d) => [d.id, d]));

export default function Cursus() {
  return (
    <div className="space-y-8">
      <PageTitle title="Cursus sur 3 ans" sub="36 mois indicatifs — rythme adaptable selon les acquis. La durée est une cible, pas une garantie de maîtrise." />

      <section>
        <h2 className="mb-3 text-lg font-bold">Les six départements</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((d) => (
            <div key={d.id} className="card !p-4">
              <div className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${d.color}`} />
                <span className="text-xs font-semibold text-slate-500">{d.num}</span>
              </div>
              <p className="mt-1 font-semibold">{d.name}</p>
              <p className="text-sm text-slate-500">{d.content}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="card border-indigo-200 dark:border-indigo-500/30">
        <p className="text-sm">
          <strong>Tu es ici :</strong> la <Link href="/formation" className="text-indigo-600 underline dark:text-indigo-400">formation intensive de 3 mois</Link> couvre le début de l&apos;année 1 (INF101–INF106) et une introduction à HTML, CSS et JavaScript (DEV201–DEV203). Les leçons détaillées des autres modules seront ajoutées module par module.
        </p>
      </div>

      {YEARS.map((y) => (
        <section key={y.num} className="space-y-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">Année {y.num}</p>
            <h2 className="text-xl font-bold">{y.title}</h2>
            <p className="text-sm text-slate-500">{y.goal}</p>
          </div>
          <div className="space-y-3">
            {y.periods.map((p) => (
              <div key={p.label} className="card !p-4">
                <p className="text-sm font-semibold">{p.label}</p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-3">
                  {p.modules.map((m) => (
                    <li key={m.code} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${dept[m.dept]?.color}`} />
                        <span className="font-mono text-xs text-slate-500">{m.code}</span>
                      </div>
                      <p className="text-sm font-medium">{m.title}</p>
                      <p className="text-xs text-slate-500">{m.notions}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm"><span className="text-slate-500">Projet :</span> {p.project}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300"><strong>Résultat attendu :</strong> {y.outcome}</p>
        </section>
      ))}

      <section className="card">
        <h2 className="font-semibold">Méthode : chaque chapitre suit le même cycle</h2>
        <ol className="mt-3 grid gap-2 sm:grid-cols-5">
          {METHOD_STEPS.map((s) => (
            <li key={s.n} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/50">
              <span className="block text-lg font-bold text-indigo-600 dark:text-indigo-400">{s.n}</span>
              <span className="block text-sm font-medium">{s.title}</span>
              <span className="block text-xs text-slate-500">{s.sub}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="text-xs text-slate-500">AZX DIGITAL UNIVERSITY est un projet personnel de formation. Son contenu et ses attestations ne constituent pas un diplôme d&apos;État ni une certification professionnelle reconnue.</p>
    </div>
  );
}
