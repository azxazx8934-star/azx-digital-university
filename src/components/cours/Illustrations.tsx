"use client";

import { useState } from "react";

const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const TARGETS = [5, 42, 65, 200, 255];

/** Huit interrupteurs = un octet. */
export function Octet() {
  const [n, setN] = useState(13);
  const [goal, setGoal] = useState(0);
  const target = TARGETS[goal];
  const won = n === target;
  const parts = WEIGHTS.filter((w) => n & w);
  const char = n >= 33 && n <= 126 ? String.fromCharCode(n) : null;
  return (
    <div>
      <div className="grid grid-cols-8 gap-1 sm:gap-2">
        {WEIGHTS.map((w) => {
          const on = !!(n & w);
          return (
            <button key={w} type="button" aria-pressed={on} aria-label={`Position ${w}, ${on ? "allumée" : "éteinte"}`} onClick={() => setN(n ^ w)}
              className={`flex min-h-20 flex-col items-center justify-between rounded-xl border-2 py-2 transition-colors ${on ? "border-indigo-600 bg-indigo-600 text-onaccent" : "border-slate-300 bg-slate-100 dark:border-slate-600 dark:bg-slate-800"}`}>
              <span className="text-xs">{w}</span>
              <span className="font-mono text-2xl font-bold">{on ? 1 : 0}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-lg" aria-live="polite">
        {parts.length ? parts.join(" + ") : "0"} = <strong className="text-2xl">{n}</strong>
        <span className="ml-3 text-base text-slate-500">{char ? `Comme lettre ou signe : « ${char} »` : "Pas de signe visible pour ce nombre"}</span>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800/60">
        <span>{won ? `Bravo, c'est bien ${target}.` : `Défi ${goal + 1} sur ${TARGETS.length} : écris le nombre ${target}.`}</span>
        {won && goal < TARGETS.length - 1 && <button type="button" className="btn-primary" onClick={() => setGoal(goal + 1)}>Défi suivant</button>}
        {won && goal === TARGETS.length - 1 && <button type="button" className="btn-ghost" onClick={() => { setGoal(0); setN(0); }}>Recommencer</button>}
      </div>
    </div>
  );
}

const COLORS = [
  { name: "Rouge", cls: "accent-red-600" },
  { name: "Vert", cls: "accent-green-600" },
  { name: "Bleu", cls: "accent-blue-600" },
];

/** Trois octets = la couleur d'un point de l'écran. */
export function Pixel() {
  const [c, setC] = useState([255, 140, 0]);
  return (
    <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
      <div className="min-h-28 rounded-2xl border border-slate-300 dark:border-slate-600" style={{ background: `rgb(${c.join(",")})` }} role="img" aria-label={`Couleur : rouge ${c[0]}, vert ${c[1]}, bleu ${c[2]}`} />
      <div className="space-y-2">
        {COLORS.map((col, i) => (
          <label key={col.name} className="grid grid-cols-[4rem_1fr_2.5rem] items-center gap-2 text-sm">
            {col.name}
            <input type="range" min={0} max={255} value={c[i]} onChange={(e) => setC(c.map((v, j) => (j === i ? +e.target.value : v)))} className={`h-11 w-full ${col.cls}`} />
            <span className="text-right font-mono">{c[i]}</span>
          </label>
        ))}
        <p className="text-sm text-slate-500">Un point de l&apos;écran = 3 octets : {c.map((v) => v.toString(2).padStart(8, "0")).join(" ")}. Essaie d&apos;obtenir du blanc, du noir, puis du jaune.</p>
      </div>
    </div>
  );
}

const PARTS = [
  { id: "stockage", name: "Stockage", role: "Le placard. Il garde tes photos, tes applications et le système, même éteint. Il est lent par rapport aux autres.", pb: "Plein : plus de photos, plus de mises à jour." },
  { id: "ram", name: "Mémoire vive", role: "Le plan de travail. Elle contient ce qui est ouvert maintenant. Elle s'efface sans courant.", pb: "Pleine : l'appareil rame et les applications se ferment." },
  { id: "cpu", name: "Processeur", role: "Le cuisinier. Il exécute les instructions une par une, des milliards de fois par seconde.", pb: "Trop chargé : l'appareil chauffe et tout ralentit." },
  { id: "io", name: "Entrées et sorties", role: "La porte et le guichet : écran, clavier, micro, antenne. Elles relient la machine au monde.", pb: "En panne : la machine marche, mais tu ne vois ou n'entends rien." },
];
const TRIPS = [
  { label: "Ouvrir une photo", path: ["stockage", "ram", "cpu", "io"] },
  { label: "Écrire un message", path: ["io", "cpu", "ram", "stockage"] },
];

/** Les quatre pièces : toucher pour comprendre, puis suivre un trajet. */
export function Machine() {
  const [sel, setSel] = useState("cpu");
  const [trip, setTrip] = useState<{ t: number; at: number } | null>(null);
  const part = PARTS.find((p) => p.id === sel)!;
  function advance(t: number) {
    const at = trip && trip.t === t && trip.at < 3 ? trip.at + 1 : 0;
    setTrip({ t, at });
    setSel(TRIPS[t].path[at]);
  }
  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PARTS.map((p) => {
          const order = trip ? TRIPS[trip.t].path.indexOf(p.id) : -1;
          const passed = trip && order <= trip.at;
          return (
            <button key={p.id} type="button" aria-pressed={sel === p.id} onClick={() => { setSel(p.id); setTrip(null); }}
              className={`relative min-h-20 rounded-xl border-2 p-3 text-sm font-semibold transition-colors ${sel === p.id ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-500/20" : "border-slate-300 dark:border-slate-600"}`}>
              {passed && <span className="absolute top-1 right-1 grid h-6 w-6 place-items-center rounded-full bg-cyan-600 text-xs text-white">{order + 1}</span>}
              {p.name}
            </button>
          );
        })}
      </div>
      <div className="mt-3 min-h-28 rounded-xl bg-slate-100 p-4 text-sm dark:bg-slate-800/60" aria-live="polite">
        <p className="font-semibold">{part.name}</p>
        <p className="mt-1">{part.role}</p>
        <p className="mt-1 text-slate-500 dark:text-slate-400">{part.pb}</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {TRIPS.map((t, i) => (
          <button key={t.label} type="button" className="btn-ghost min-h-11" onClick={() => advance(i)}>
            {t.label} : {trip?.t === i ? (trip.at < 3 ? `étape ${trip.at + 1} sur 4, continuer` : "terminé, recommencer") : "suivre le trajet"}
          </button>
        ))}
      </div>
    </div>
  );
}
