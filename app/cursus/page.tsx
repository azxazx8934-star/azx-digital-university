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
        <h2 className="mb-3 text-lg font-bold">Les huit départements</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.map((d) => (
            <div key={d.id} className="card !p-4">
              <div className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${d.color}`} />
                <span className="ml-auto text-lg font-bold">{d.share} %</span>
              </div>
              <p className="mt-1 font-semibold">{d.name}</p>
              <p className="text-sm text-slate-500">{d.content}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="card border-indigo-200 dark:border-indigo-500/30">
        <p className="text-sm">
          <strong>Tu es ici :</strong> début de l&apos;année 1, avec le <Link href="/cours/ordinateur-internet" className="text-indigo-600 underline dark:text-indigo-400">cours pilote</Link> et la <Link href="/formation" className="text-indigo-600 underline dark:text-indigo-400">formation intensive de 3 mois</Link>. Les autres modules seront ajoutés un par un.
        </p>
      </div>

      {YEARS.map((y) => (
        <section key={y.num} className="space-y-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">Année {y.num}</p>
            <h2 className="text-xl font-bold">{y.title}</h2>
            <p className="text-sm text-slate-500">{y.goal}</p>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {y.modules.map((m) => (
              <li key={m.code} className="card !p-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dept[m.dept].color}`} />
                  {dept[m.dept].name}
                </div>
                <p className="mt-1 font-medium">{m.title}</p>
                {m.href && <Link href={m.href} className="text-sm text-indigo-600 underline dark:text-indigo-400">Ouvrir le cours</Link>}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-600 dark:text-slate-300"><strong>Objectif :</strong> {y.outcome}</p>
        </section>
      ))}

      <section className="card">
        <h2 className="font-semibold">Méthode : chaque cours suit neuf étapes</h2>
        <ol className="mt-3 grid list-inside list-decimal gap-2 text-sm sm:grid-cols-3">
          {METHOD_STEPS.map((s) => (
            <li key={s} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">{s}</li>
          ))}
        </ol>
      </section>

      <p className="text-xs text-slate-500">AZX DIGITAL UNIVERSITY est un projet personnel de formation. Son contenu et ses attestations ne constituent pas un diplôme d&apos;État ni une certification professionnelle reconnue.</p>
    </div>
  );
}
