import type { Metadata } from "next";
import Link from "next/link";
import { DEPARTMENTS, GERMAN_YEARS, HOURS, METHOD_STEPS, YEARS } from "@/content/curriculum";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Cursus 3 ans" };

const dept = Object.fromEntries(DEPARTMENTS.map((d) => [d.id, d]));

export default function Cursus() {
  return (
    <div className="space-y-8">
      <PageTitle title="Cursus sur 3 ans" sub="Pour chaque module : quand, combien d'heures, ce que tu sauras faire et ce que tu rends pour le prouver. Les durées sont des cibles, à ajuster selon tes acquis." />

      <section>
        <h2 className="text-lg font-bold">Les huit départements, plus l&apos;allemand</h2>
        <p className="mb-3">À 3 h par jour, 6 jours sur 7 et 48 semaines, tu as environ {HOURS.perYear} heures par an. L&apos;allemand en prend {HOURS.german}. Les huit départements se partagent les {HOURS.departments} autres selon tes pourcentages.</p>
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
          <strong>Tu es ici :</strong> début de l&apos;année 1. Les mois 1 à 3 sont détaillés séance par séance dans <Link href="/programme" className="text-indigo-600 underline dark:text-indigo-400">ton programme</Link>. Les séances des mois suivants seront écrites au fur et à mesure, selon tes progrès.
        </p>
      </div>

      {YEARS.map((y) => (
        <section key={y.num} className="space-y-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">Année {y.num}</p>
            <h2 className="text-xl font-bold">{y.title}</h2>
            <p className="text-sm text-slate-500">{y.goal}</p>
          </div>
          <ul className="grid gap-2 md:grid-cols-2">
            {y.modules.map((m) => (
              <li key={m.code} className="card !p-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dept[m.dept].color}`} />
                  {dept[m.dept].name}
                </div>
                <h3 className="mt-1">{m.title}</h3>
                <p className="text-sm text-slate-500">{m.months[0] === m.months[1] ? `Mois ${m.months[0]}` : `Mois ${m.months[0]} à ${m.months[1]}`}, environ {m.hours} h</p>
                <p className="mt-2 text-sm font-bold">Tu sauras :</p>
                <ul className="list-disc pl-5 text-sm">{m.skills.map((k) => <li key={k}>{k.charAt(0).toLowerCase() + k.slice(1)}</li>)}</ul>
                <p className="mt-2 text-sm"><strong>À rendre :</strong> {m.proof}</p>
                {m.href && <Link href={m.href} className="text-sm text-indigo-600 underline dark:text-indigo-400">Ouvrir le cours</Link>}
              </li>
            ))}
            <li className="card !p-4">
              <div className="flex items-center gap-2 text-sm text-slate-500"><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-600" />Langue pour ton projet</div>
              <h3 className="mt-1">Allemand</h3>
              <p className="text-sm text-slate-500">Toute l&apos;année, 45 min par jour, environ {HOURS.german} h</p>
              <p className="mt-2 text-sm">{GERMAN_YEARS[y.num].goal}</p>
              <p className="mt-2 text-sm"><strong>À rendre :</strong> {GERMAN_YEARS[y.num].proof}</p>
            </li>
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
