"use client";

import { useEffect, useState } from "react";
import { useMotion } from "@/components/Mouvement";

type P = [number, number];
const PHONE: P = [45, 165];
const ANT: P = [125, 85];
const DNS: P = [215, 45];
const ROUTER: P = [215, 150];
const SERVER: P = [325, 85];

const SCENES: { text: string; from: P; to: P; dots: number; color: string; page?: "vide" | "partie" | "pleine" }[] = [
  { text: "Tu touches un lien. L'écran envoie la position de ton doigt au processeur.", from: PHONE, to: PHONE, dots: 1, color: "fill-indigo-500" },
  { text: "Le navigateur lit le nom du site. Il ne connaît pas encore son adresse.", from: PHONE, to: ANT, dots: 1, color: "fill-amber-500" },
  { text: "Il demande à l'annuaire DNS : « Quelle est l'adresse de ce site ? »", from: ANT, to: DNS, dots: 1, color: "fill-amber-500" },
  { text: "L'annuaire répond avec une adresse IP. Le téléphone sait enfin où aller.", from: DNS, to: ANT, dots: 1, color: "fill-emerald-500" },
  { text: "La demande part vers le serveur, de routeur en routeur.", from: ROUTER, to: SERVER, dots: 1, color: "fill-indigo-500" },
  { text: "Le serveur envoie la page, découpée en paquets numérotés.", from: SERVER, to: ROUTER, dots: 4, color: "fill-cyan-500", page: "vide" },
  { text: "Les paquets arrivent au téléphone. Certains peuvent arriver dans le désordre.", from: ANT, to: PHONE, dots: 4, color: "fill-cyan-500", page: "partie" },
  { text: "Le processeur les assemble et l'écran affiche la page. Tout cela en un instant.", from: PHONE, to: PHONE, dots: 0, color: "fill-cyan-500", page: "pleine" },
];

function Node({ at, label, children, on }: { at: P; label: string; children: React.ReactNode; on: boolean }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]})`}>
      <circle r="24" className={on ? "fill-indigo-100 stroke-indigo-500 dark:fill-indigo-500/30" : "fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600"} strokeWidth={on ? 2.5 : 1.5} />
      <g className="stroke-slate-700 dark:stroke-slate-200" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</g>
      <text y="38" textAnchor="middle" className="fill-slate-600 text-[11px] font-medium dark:fill-slate-300">{label}</text>
    </g>
  );
}

export function IntroAnimation() {
  const [scene, setScene] = useState(0);
  const [wanted, setPlaying] = useState(true); // démarre seule
  const motion = useMotion();
  const playing = wanted && motion;
  const s = SCENES[scene];
  const last = scene === SCENES.length - 1;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (scene >= SCENES.length - 1) setPlaying(false);
      else setScene(scene + 1);
    }, 4400);
    return () => clearTimeout(t);
  }, [playing, scene]);

  const near = (p: P) => s.from === p || s.to === p;

  return (
    <div>
      <div className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800/60">
        <svg viewBox="0 0 370 215" className="block w-full" role="img" aria-label={`Animation, étape ${scene + 1} sur ${SCENES.length}. ${s.text}`}>
          <g className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="3">
            {[[PHONE, ANT], [ANT, DNS], [ANT, ROUTER], [ROUTER, SERVER]].map(([a, b], i) => (
              <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeDasharray={i === 0 ? "2 7" : undefined} strokeLinecap="round" />
            ))}
          </g>
          <Node at={PHONE} label="Téléphone" on={near(PHONE)}>
            <rect x="-8" y="-14" width="16" height="28" rx="3" />
            {s.page && <path d={s.page === "vide" ? "M-4 -8h2" : s.page === "partie" ? "M-4 -8h8M-4 -3h4" : "M-4 -8h8M-4 -3h8M-4 2h8M-4 7h5"} className="stroke-cyan-500" />}
          </Node>
          <Node at={ANT} label="Antenne" on={near(ANT)}>
            <path d="M0 -4L-7 14M0 -4L7 14M-4 7h8M-6 -10a8 8 0 0 0 0 11M6 -10a8 8 0 0 1 0 11" />
          </Node>
          <Node at={DNS} label="Annuaire DNS" on={near(DNS)}>
            <path d="M-10 -11h17a3 3 0 0 1 3 3v19h-17a3 3 0 0 1 -3 -3zM-4 -5h8M-4 0h8M-4 5h5" />
          </Node>
          <Node at={ROUTER} label="Routeurs" on={near(ROUTER)}>
            <path d="M-12 0h24M8 -4l4 4l-4 4M-8 -4l-4 4l4 4M0 -12v24M-4 -8l4 -4l4 4M-4 8l4 4l4 -4" />
          </Node>
          <Node at={SERVER} label="Serveur" on={near(SERVER)}>
            <path d="M-11 -12h22v10h-22zM-11 2h22v10h-22zM-6 -7h1M-6 7h1" />
          </Node>
          {Array.from({ length: s.dots }, (_, i) => (
            <g key={`${scene}-${i}`} className="azx-voyage" style={{ "--x1": `${s.from[0]}px`, "--y1": `${s.from[1]}px`, "--x2": `${s.to[0]}px`, "--y2": `${s.to[1]}px`, animationDelay: `${i * 0.25}s` } as React.CSSProperties}>
              <circle r="8" className={s.color} />
              {s.dots > 1 && <text y="3.5" textAnchor="middle" className="fill-white text-[10px] font-bold">{i + 1}</text>}
            </g>
          ))}
        </svg>
      </div>
      <p className="mt-3 min-h-14 text-base" aria-live="polite">
        <strong>{scene + 1}. </strong>{s.text}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-primary min-h-11" onClick={() => { if (last) setScene(0); setPlaying(last ? true : !playing); }}>
          {playing ? "Pause" : last ? "Revoir" : "Lire"}
        </button>
        <button type="button" className="btn-ghost min-h-11" disabled={scene === 0} onClick={() => { setPlaying(false); setScene(scene - 1); }}>Précédent</button>
        <button type="button" className="btn-ghost min-h-11" disabled={last} onClick={() => { setPlaying(false); setScene(scene + 1); }}>Suivant</button>
        <span className="text-sm text-slate-500">{scene + 1} / {SCENES.length}</span>
      </div>
    </div>
  );
}
