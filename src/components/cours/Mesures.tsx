"use client";

import { useState } from "react";
import { calculJs } from "@/lib/labo";
import { LaboStatus } from "./LaboStatus";
import { useLabo } from "./useLabo";

const fr = (n: number, digits = 0) => n.toLocaleString("fr-FR", { maximumFractionDigits: digits });

/** Mesure réelle de l'aller-retour vers le serveur de l'application. */
export function MesureLatence() {
  const [times, setTimes] = useState<number[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function measure() {
    setBusy(true);
    setMsg("");
    const list: number[] = [];
    try {
      for (let i = 0; i < 6; i++) {
        const from = performance.now();
        // HEAD : le service worker ne répond pas à sa place, la demande va jusqu'au serveur.
        await fetch(`/icons/icon-192.png?mesure=${Date.now()}`, { method: "HEAD", cache: "no-store" });
        const ms = performance.now() - from;
        if (i > 0) list.push(ms); // le premier essai prépare la connexion
        setTimes([...list]);
      }
    } catch {
      setTimes([]);
      setMsg("Pas de réponse : tu es hors ligne. C'est aussi un résultat ! Rétablis la connexion et recommence.");
    }
    setBusy(false);
  }

  const max = Math.max(...times, 1);
  const median = [...times].sort((a, b) => a - b)[Math.floor(times.length / 2)];
  return (
    <div>
      <p className="text-sm">Ce bouton envoie de vraies demandes au serveur de cette application et mesure le temps de réponse sur ton appareil.</p>
      <button type="button" className="btn-primary mt-3 min-h-11" onClick={measure} disabled={busy}>{busy ? "Mesure en cours…" : "Mesurer ma latence"}</button>
      <div aria-live="polite" className="mt-3 space-y-1">
        {times.map((t, i) => (
          <div key={i} className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-sm">
            <span>{fr(t)} ms</span>
            <span className="h-3 rounded-full bg-cyan-600" style={{ width: `${Math.max(3, (t / max) * 100)}%` }} />
          </div>
        ))}
        {times.length === 5 && !busy && <p className="pt-2 text-sm"><strong>Valeur du milieu : {fr(median)} ms.</strong> Note-la pour ton projet. Recommence en Wi-Fi puis en données mobiles, ou dans une autre pièce.</p>}
        {msg && <p className="text-sm">{msg}</p>}
      </div>
    </div>
  );
}

interface Bench { n: number; rust: number; js: number }

/** Mesure réelle de la vitesse de calcul de l'appareil, en Rust puis en JavaScript. */
export function VitesseCalcul() {
  const { labo, failed, retry } = useLabo();
  const [r, setR] = useState<Bench | null>(null);
  const [busy, setBusy] = useState(false);
  if (!labo) return <LaboStatus failed={failed} retry={retry} />;

  function run() {
    if (!labo) return;
    setBusy(true);
    setTimeout(() => {
      const time = (f: (n: number) => number, n: number) => {
        const from = performance.now();
        f(n);
        return performance.now() - from;
      };
      calculJs(1_000_000); // échauffement
      labo.calcul(1_000_000);
      let n = 4_000_000;
      while (n < 500_000_000 && time(labo.calcul, n) < 120) n *= 2;
      const best = (f: (n: number) => number) => Math.min(time(f, n), time(f, n), time(f, n));
      setR({ n, rust: best(labo.calcul), js: best(calculJs) });
      setBusy(false);
    }, 50);
  }

  const rows = r ? [["Rust", r.rust] as const, ["JavaScript", r.js] as const] : [];
  const max = r ? Math.max(r.rust, r.js) : 1;
  return (
    <div>
      <p className="text-sm">Ton appareil répète des millions de fois un petit calcul, d&apos;abord en Rust, puis en JavaScript. Le résultat dépend de ton processeur et de ton navigateur.</p>
      <button type="button" className="btn-primary mt-3 min-h-11" onClick={run} disabled={busy}>{busy ? "Calcul en cours…" : "Tester mon processeur"}</button>
      <div aria-live="polite">
        {r && (
          <div className="mt-3 space-y-2 text-sm">
            <p>{fr(r.n / 1e6)} millions de tours, soit environ <strong>{fr(r.n / r.rust / 1000)} millions de tours par seconde</strong> en Rust.</p>
            {rows.map(([name, ms]) => (
              <div key={name} className="grid grid-cols-[5.5rem_1fr_4rem] items-center gap-2">
                <span>{name}</span>
                <span className="h-3 rounded-full bg-indigo-600" style={{ width: `${Math.max(3, (ms / max) * 100)}%` }} />
                <span className="text-right">{fr(ms)} ms</span>
              </div>
            ))}
            <p className="text-slate-500">Si les deux barres se ressemblent, c&apos;est normal : les navigateurs savent aussi rendre le JavaScript très rapide. Relance le test après avoir fermé d&apos;autres applications.</p>
          </div>
        )}
      </div>
    </div>
  );
}
