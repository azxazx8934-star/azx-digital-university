"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Markdown } from "@/components/Markdown";
import { VerifyBadge } from "@/components/ui";
import { Evaluation } from "@/components/cours/Evaluation";
import { Exercices } from "@/components/cours/Exercices";
import { Machine, Octet, Pixel } from "@/components/cours/Illustrations";
import { IntroAnimation } from "@/components/cours/IntroAnimation";
import { MesureLatence, VitesseCalcul } from "@/components/cours/Mesures";
import { MiniInternet } from "@/components/cours/MiniInternet";
import { MiniOrdinateur } from "@/components/cours/MiniOrdinateur";
import { Professeur } from "@/components/cours/Professeur";
import { SceneLecon } from "@/components/cours/ScenesLecon";
import { MotionNotice } from "@/components/Mouvement";
import { Projet } from "@/components/cours/Projet";
import { COURSE, DEMOS, LINKS, SECTIONS, STEPS, stepKey } from "@/content/cours/ordinateur-internet";
import { duration } from "@/lib/cours";
import { toggleSelfCheck, useData } from "@/lib/store";

/** L'étape affichée est dans l'adresse (#etape-3) : le bouton « retour » du téléphone fonctionne. */
function useStep() {
  return useSyncExternalStore(
    (l) => {
      window.addEventListener("hashchange", l);
      return () => window.removeEventListener("hashchange", l);
    },
    () => {
      const n = Number(/^#etape-(\d)$/.exec(location.hash)?.[1]);
      return n >= 1 && n <= STEPS.length ? n : 1;
    },
    () => 1,
  );
}

function goTo(n: number) {
  location.hash = `etape-${n}`;
  document.getElementById("cours-haut")?.scrollIntoView();
}

export function CoursView() {
  const d = useData();
  const n = useStep();
  const step = STEPS[n - 1];
  const tabs = useRef<HTMLElement>(null);
  useEffect(() => {
    // Garde l'étape active visible dans la barre, sans faire bouger la page.
    const bar = tabs.current;
    const tab = bar?.querySelector<HTMLElement>("[aria-current]");
    if (bar && tab) bar.scrollLeft += tab.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - tab.offsetWidth) / 2;
  }, [n]);
  const done = (x: number) => !!d.selfChecks[stepKey(x)];

  return (
    <article className="space-y-5">
      <header>
        <Link href="/cours" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Tous les cours</Link>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          Cours pilote <VerifyBadge source={COURSE.source} />
        </div>
        <h1 className="mt-1 text-2xl font-bold text-balance md:text-3xl">{COURSE.title}</h1>
      </header>

      <nav ref={tabs} id="cours-haut" aria-label="Étapes du cours" className="-mx-4 scroll-mt-20 overflow-x-auto px-4 md:mx-0 md:px-0">
        <ol className="flex w-max gap-1.5 pb-1">
          {STEPS.map((s) => (
            <li key={s.num}>
              <a href={`#etape-${s.num}`} aria-current={s.num === n ? "step" : undefined}
                className={`flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm ${s.num === n ? "bg-indigo-600 font-semibold text-onaccent" : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"}`}>
                <span aria-label={done(s.num) ? "Terminée" : undefined}>{done(s.num) ? "✓" : s.num}</span>{s.short}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div>
        <h2 className="text-xl font-bold">{step.num}. {step.title}</h2>
        <p className="text-sm text-slate-500">Séance {step.day}, environ {duration(step.minutes)}</p>
      </div>

      <div key={n} className="azx-etape space-y-5">
        {n === 1 && <Intro />}
        {n === 2 && <Lecon />}
        {n === 3 && (
          <>
            <Card title="Touche les pièces de la machine"><Machine /></Card>
            <Card title="Huit interrupteurs font un octet"><Octet /></Card>
            <Card title="Trois octets font une couleur"><Pixel /></Card>
          </>
        )}
        {n === 4 && <Demo />}
        {n === 5 && <Exercices />}
        {n === 6 && (
          <>
            <Card title="Le mini-ordinateur"><MiniOrdinateur /></Card>
            <Card title="Le mini-Internet"><MiniInternet /></Card>
            <Card title="À quelle vitesse calcule ton appareil ?"><VitesseCalcul /></Card>
            <p className="text-sm text-slate-500">Le mini-ordinateur et le mini-Internet sont des simulations simplifiées, programmées en Rust. Le test de vitesse, lui, mesure vraiment ton appareil.</p>
          </>
        )}
        {n === 7 && <Card><Professeur /></Card>}
        {n === 8 && <Evaluation goTo={goTo} />}
        {n === 9 && <Projet />}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
        {n > 1 ? <button type="button" className="btn-ghost min-h-11" onClick={() => goTo(n - 1)}>← Étape {n - 1}</button> : <span />}
        <div className="flex flex-wrap gap-2">
          {done(n) && <button type="button" className="btn-ghost min-h-11" onClick={() => toggleSelfCheck(stepKey(n), false)}>Marquer à refaire</button>}
          {(n < STEPS.length || !done(n)) && (
            <button type="button" className="btn-primary min-h-11" onClick={() => { if (!done(n)) toggleSelfCheck(stepKey(n), true); if (n < STEPS.length) goTo(n + 1); }}>
              {n === STEPS.length ? "Terminer le cours" : done(n) ? "Étape suivante →" : "Terminé, étape suivante →"}
            </button>
          )}
          {n === STEPS.length && done(n) && <Link className="btn-primary min-h-11" href="/carnet">Écrire dans mon carnet</Link>}
        </div>
      </footer>
    </article>
  );
}

function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="card">
      {title && <h3 className="mb-3 text-lg font-semibold">{title}</h3>}
      {children}
    </section>
  );
}

function Intro() {
  return (
    <>
      <MotionNotice />
      <Card><IntroAnimation /></Card>
      <p className="max-w-prose text-lg">{COURSE.intro}</p>
      <Card title="Ton programme : deux séances de 3 heures">
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2].map((day) => (
            <div key={day}>
              <p className="font-semibold">Séance {day}</p>
              <ul className="mt-1 text-sm">
                {STEPS.filter((s) => s.day === day).map((s) => <li key={s.num} className="flex justify-between gap-3 border-b border-slate-200 py-1.5 dark:border-slate-800"><span>{s.num}. {s.title}</span><span className="shrink-0 text-slate-500">{duration(s.minutes)}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-500">Plus de 70 % du temps est de la pratique. Va à ton rythme : tes progrès sont enregistrés sur cet appareil.</p>
      </Card>
    </>
  );
}

function Lecon() {
  return (
    <>
      {SECTIONS.map((s, i) => (
        <div key={s.id} className="space-y-3">
          {SECTIONS[i - 1]?.part !== s.part && <p className="pt-2 text-lg font-bold text-indigo-700 dark:text-indigo-300">{s.part}</p>}
          <section className="card">
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <SceneLecon id={s.id} />
            <div className="max-w-prose"><Markdown text={s.body} /></div>
            <p className="mt-3 rounded-xl bg-indigo-50 p-3 text-sm dark:bg-indigo-500/15"><strong>À retenir.</strong> {s.remember}</p>
          </section>
        </div>
      ))}
      <Card title="Pour aller plus loin : universités et vidéos">
        <p className="text-sm text-slate-500">Rien n&apos;est obligatoire. Commence par les liens en français. Les vidéos ne marchent pas hors ligne et consomment des données.</p>
        <ul className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
          {LINKS.map((l) => (
            <li key={l.url} className="py-3">
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 underline underline-offset-2 dark:text-indigo-300">{l.title}</a>
              <p className="text-sm">{l.from}. <span className="font-medium">{l.lang === "fr" ? "En français" : "En anglais"}</span>, {l.kind}.</p>
              <p className="text-sm text-slate-500">{l.why}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-500">Pour une vidéo en anglais sur YouTube : Paramètres, Sous-titres, Traduire automatiquement, Français. La traduction peut contenir des erreurs.</p>
      </Card>
    </>
  );
}

function Demo() {
  return (
    <>
      <p>Prends ton téléphone ou ton PC et fais chaque geste en même temps.</p>
      {DEMOS.map((demo, i) => (
        <Card key={demo.title} title={`${i + 1}. ${demo.title}`}>
          <div className="grid gap-4 md:grid-cols-2">
            {([["Sur téléphone Android", demo.phone], ["Sur PC", demo.pc]] as const).map(([label, list]) => (
              <div key={label}>
                <p className="font-semibold">{label}</p>
                <Markdown text={list.map((x, k) => (list.length > 1 ? `${k + 1}. ${x}` : x)).join("\n")} />
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-slate-100 px-3 text-sm dark:bg-slate-800/60"><Markdown text={demo.see} /></div>
        </Card>
      ))}
      <Card title={`${DEMOS.length + 1}. Mesure ta vraie latence`}><MesureLatence /></Card>
    </>
  );
}
