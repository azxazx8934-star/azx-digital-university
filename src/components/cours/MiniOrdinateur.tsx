"use client";

import { useState } from "react";
import { CHALLENGES, FREE_PROGRAM, INSTRUCTIONS, challengeKey } from "@/content/cours/ordinateur-internet";
import type { CpuError, CpuState } from "@/lib/labo";
import { toggleSelfCheck, useData } from "@/lib/store";
import { LaboStatus } from "./LaboStatus";
import { useLabo } from "./useLabo";

const TABS = [...CHALLENGES.map((c) => ({ id: c.id, title: c.title, start: c.start })), { id: "libre", title: "Libre", start: FREE_PROGRAM }];

export function MiniOrdinateur() {
  const { labo, failed, retry } = useLabo();
  const d = useData();
  const [tab, setTab] = useState(TABS[0].id);
  const [codes, setCodes] = useState<Record<string, string>>(() => Object.fromEntries(TABS.map((t) => [t.id, t.start])));
  const [state, setState] = useState<CpuState | null>(null);
  const [error, setError] = useState<CpuError | null>(null);

  const challenge = CHALLENGES.find((c) => c.id === tab);
  const code = codes[tab];

  function reset(next = tab) {
    setTab(next);
    setState(null);
    setError(null);
  }

  function go(all: boolean) {
    if (!labo) return;
    let s = state;
    if (!s || s.halted) {
      const r = labo.load(code);
      if (!r.ok) {
        setState(null);
        setError(r);
        return;
      }
      s = r;
      setError(null);
    }
    s = all ? labo.run() : labo.step();
    setState(s);
    if (challenge && s.halted && verdict(s) === "ok" && !d.selfChecks[challengeKey(challenge.id)]) toggleSelfCheck(challengeKey(challenge.id), true);
  }

  function verdict(s: CpuState): "ok" | string {
    if (!challenge) return "";
    if (s.tooLong) return "Ton programme tourne en boucle sans fin. Qu'est-ce qui doit changer pour qu'il s'arrête ?";
    if (s.output.join() !== challenge.expected.join()) return `Affiché : ${s.output.join(", ") || "rien"}. Attendu : ${challenge.expected.join(", ")}. Avance pas à pas pour trouver la ligne où ça change.`;
    const missing = challenge.mustUse.filter((u) => !s.used.includes(u));
    if (missing.length) return `Le résultat est bon, mais sans utiliser ${missing.join(", ")}. Le but est d'apprendre à s'en servir.`;
    return "ok";
  }

  const result = state?.halted && challenge ? verdict(state) : "";
  const running = !!state && !state.halted;

  if (!labo) return <LaboStatus failed={failed} retry={retry} />;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Défis">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => reset(t.id)} className={`${tab === t.id ? "btn-primary" : "btn-ghost"} min-h-11`}>
            {d.selfChecks[challengeKey(t.id)] ? "✓ " : ""}{t.title}
          </button>
        ))}
      </div>
      <p>{challenge ? challenge.goal : "Écris ce que tu veux. Valeurs de 0 à 255, 16 cases de mémoire."}</p>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="azx-programme" className="text-sm font-semibold">Ton programme</label>
          <textarea id="azx-programme" spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={12} value={code}
            onChange={(e) => { setCodes({ ...codes, [tab]: e.target.value }); setState(null); setError(null); }}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-900 p-3 font-mono text-base text-slate-100 focus:outline-2 focus:outline-indigo-500 dark:border-slate-700" />
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className="btn-primary min-h-11" onClick={() => go(false)}>{running ? "Instruction suivante" : "Pas à pas"}</button>
            <button type="button" className="btn-ghost min-h-11" onClick={() => go(true)}>Tout exécuter</button>
            <button type="button" className="btn-ghost min-h-11" onClick={() => reset()} disabled={!state && !error}>Arrêter</button>
            <button type="button" className="btn-ghost min-h-11" onClick={() => { setCodes({ ...codes, [tab]: TABS.find((t) => t.id === tab)!.start }); reset(); }}>Code de départ</button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {(["a", "b"] as const).map((r) => (
              <div key={r} className="rounded-xl bg-indigo-50 p-3 dark:bg-indigo-500/15">
                <p className="text-sm">Registre {r.toUpperCase()}</p>
                <p className="font-mono text-2xl font-bold">{state?.[r] ?? 0}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-sm font-semibold">Mémoire</p>
            <div className="mt-1 grid grid-cols-8 gap-1">
              {(state?.memory ?? Array<number>(16).fill(0)).map((v, i) => (
                <div key={i} className={`rounded-md py-1 text-center ${v ? "bg-cyan-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>
                  <span className="block text-[11px] opacity-80">{i}</span>
                  <span className="font-mono text-sm">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-slate-900 p-3 text-slate-100">
            <p className="text-sm text-slate-400">Écran</p>
            <p className="min-h-7 font-mono text-lg break-words">{state?.output.join("  ") || " "}</p>
          </div>
          <div aria-live="polite" className="min-h-16 text-sm">
            {error && <p className="rounded-xl bg-rose-100 p-3 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200"><strong>Ligne {error.line}.</strong> {error.message}</p>}
            {state && (
              <p>
                {state.line > 0 && <strong>Ligne {state.line}. </strong>}{state.last}
                <span className="block text-slate-500">{state.steps} instruction{state.steps > 1 ? "s" : ""} exécutée{state.steps > 1 ? "s" : ""}{running && state.nextLine ? `, prochaine ligne : ${state.nextLine}` : ""}</span>
              </p>
            )}
            {!state && !error && <p className="text-slate-500">Appuie sur « Pas à pas » pour exécuter la première instruction.</p>}
          </div>
          {result && (
            <p role="status" className={`${result === "ok" ? "azx-juste" : "azx-faux"} rounded-xl p-3 text-sm ${result === "ok" ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200" : "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200"}`}>
              {result === "ok" ? `Défi réussi. ${challenge!.success}` : result}
            </p>
          )}
        </div>
      </div>

      <details className="rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800/60">
        <summary className="cursor-pointer font-semibold">Les instructions que tu peux utiliser</summary>
        <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[9rem_1fr]">
          {INSTRUCTIONS.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-mono font-semibold">{k}</dt>
              <dd className="mb-2 sm:mb-0">{v}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
