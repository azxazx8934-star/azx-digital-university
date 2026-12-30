"use client";

import { useEffect, useRef, useState } from "react";
import { NET_LINKS, type NetError, type NetResult, type Trip } from "@/lib/labo";
import { motionOn } from "@/components/Mouvement";
import { LaboStatus } from "./LaboStatus";
import { useLabo } from "./useLabo";

const NODES = [
  { name: "Téléphone", x: 35, y: 110 },
  { name: "Antenne", x: 105, y: 110 },
  { name: "R1", x: 175, y: 45 },
  { name: "R2", x: 175, y: 175 },
  { name: "R3", x: 260, y: 45 },
  { name: "R4", x: 260, y: 175 },
  { name: "Serveur", x: 335, y: 110 },
];

/** Position d'un paquet à l'instant t (ms simulées), ou null s'il n'est pas en route. */
function position(trip: Trip, path: number[], t: number) {
  let left = t - trip.start;
  if (left < 0) return null;
  for (let hop = 0; hop < path.length - 1; hop++) {
    const [a, b] = [path[hop], path[hop + 1]];
    const ms = NET_LINKS.find(([x, y]) => (x === a && y === b) || (x === b && y === a))![2];
    const lost = trip.lostAt === hop;
    const end = lost ? ms / 2 : ms;
    if (left <= end || (lost && left <= end + 25)) {
      const k = Math.min(left, end) / ms;
      return { x: NODES[a].x + (NODES[b].x - NODES[a].x) * k, y: NODES[a].y + (NODES[b].y - NODES[a].y) * k, lost: lost && left > end };
    }
    if (lost) return null;
    left -= ms;
  }
  return null;
}

export function MiniInternet() {
  const { labo, failed, retry } = useLabo();
  const [message, setMessage] = useState("Bonjour, je suis à Niamey !");
  const [cut, setCut] = useState(0);
  const [loss, setLoss] = useState(10);
  const [check, setCheck] = useState(true);
  const [res, setRes] = useState<NetResult | NetError | null>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function stop() {
    cancelAnimationFrame(frame.current);
    setPlaying(false);
    setRes(null);
  }

  function send() {
    if (!labo) return;
    cancelAnimationFrame(frame.current);
    const r = labo.send(message || "?", cut, loss, check, Math.floor(Math.random() * 2 ** 32));
    setRes(r);
    if (!r.ok) return;
    if (!motionOn()) {
      setTime(r.duration);
      return;
    }
    setPlaying(true);
    const from = performance.now();
    const real = Math.min(9000, Math.max(2500, r.duration * 14)); // ralenti pour pouvoir regarder
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - from) / real));
      setTime(k * r.duration);
      if (k < 1) frame.current = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    frame.current = requestAnimationFrame(tick);
  }

  if (!labo) return <LaboStatus failed={failed} retry={retry} />;

  const ok = res?.ok ? res : null;
  const onPath = (a: number, b: number) => !!ok && ok.path.some((n, i) => (n === a && ok.path[i + 1] === b) || (n === b && ok.path[i + 1] === a));

  return (
    <div className="space-y-4">
      <p>Écris un message, puis envoie-le. Touche un lien pour le couper ou le réparer, et regarde les paquets changer de route.</p>
      <div className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800/60">
        <svg viewBox="0 0 370 220" className="block w-full" role="group" aria-label="Carte du mini-Internet">
          {NET_LINKS.map(([a, b, ms], i) => {
            const isCut = !!((cut >> i) & 1);
            const [A, B] = [NODES[a], NODES[b]];
            const [mx, my] = [A.x + (B.x - A.x) * 0.5, A.y + (B.y - A.y) * 0.5];
            const toggle = () => { stop(); setCut(cut ^ (1 << i)); };
            return (
              <g key={i} role="button" tabIndex={0} aria-pressed={isCut} aria-label={`Lien ${A.name} vers ${B.name}, ${ms} ms, ${isCut ? "coupé" : "actif"}`} className="cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-500"
                onClick={toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}>
                <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="transparent" strokeWidth="26" />
                <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} strokeWidth={onPath(a, b) ? 5 : 3} strokeLinecap="round" strokeDasharray={isCut ? "3 9" : undefined}
                  className={isCut ? "stroke-rose-500" : onPath(a, b) ? "stroke-indigo-500" : "stroke-slate-400 dark:stroke-slate-500"} />
                <rect x={mx - 13} y={my - 8} width="26" height="16" rx="5" className="fill-slate-100 dark:fill-slate-800" />
                <text x={mx} y={my + 4} textAnchor="middle" className={`text-[11px] font-medium ${isCut ? "fill-rose-600 dark:fill-rose-400" : "fill-slate-600 dark:fill-slate-300"}`}>{isCut ? "✕" : ms}</text>
              </g>
            );
          })}
          {NODES.map((n, i) => (
            <g key={n.name} transform={`translate(${n.x} ${n.y})`} pointerEvents="none">
              <circle r="16" className={i === 0 || i === 6 ? "fill-indigo-600" : "fill-slate-600 dark:fill-slate-400"} />
              <text x={i === 1 ? -10 : i === 6 ? 8 : 0} y={[1, 2, 4, 6].includes(i) ? -21 : 29} textAnchor="middle" className="fill-slate-700 text-[11px] font-medium dark:fill-slate-200">{n.name}</text>
            </g>
          ))}
          {ok && playing && ok.trips.map((t, i) => {
            const p = position(t, ok.path, time);
            if (!p) return null;
            return (
              <g key={i} transform={`translate(${p.x} ${p.y})`} pointerEvents="none">
                <circle r="9" className={p.lost ? "fill-rose-600" : t.attempt > 1 ? "fill-amber-600" : "fill-cyan-600"} />
                <text y="3.5" textAnchor="middle" className="fill-white text-[10px] font-bold">{p.lost ? "✕" : t.seq + 1}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-sm text-slate-500">Les nombres sont des millisecondes. Bleu : premier envoi. Orange : renvoi. Rouge : paquet perdu.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Message
          <input type="text" maxLength={64} value={message} onChange={(e) => { stop(); setMessage(e.target.value); }} className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-transparent px-3 text-base font-normal dark:border-slate-700" />
        </label>
        <label className="text-sm font-semibold">
          Perte sur chaque lien : {loss} %
          <input type="range" min={0} max={50} step={5} value={loss} onChange={(e) => { stop(); setLoss(+e.target.value); }} className="mt-1 h-11 w-full accent-indigo-600" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn-primary min-h-11" onClick={send}>{playing ? "Renvoyer" : "Envoyer le message"}</button>
        {[true, false].map((v) => (
          <button key={String(v)} type="button" aria-pressed={check === v} onClick={() => { stop(); setCheck(v); }} className={`btn min-h-11 border-2 ${check === v ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-500/20" : "border-slate-300 dark:border-slate-600"}`}>
            {v ? "TCP : vérifie et renvoie" : "UDP : envoie sans vérifier"}
          </button>
        ))}
        {cut !== 0 && <button type="button" className="btn-ghost min-h-11" onClick={() => { stop(); setCut(0); }}>Réparer tous les liens</button>}
      </div>

      <div aria-live="polite">
        {res && !res.ok && <p className="rounded-xl bg-rose-100 p-3 text-sm text-rose-900 dark:bg-rose-500/15 dark:text-rose-200">{res.message}</p>}
        {ok && !playing && (
          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800/60">
            <p className="text-sm font-semibold">Le serveur a reçu</p>
            <p className="mt-1 font-mono text-base break-words">
              {ok.received.map((r, i) => r === null ? <mark key={i} className="mx-0.5 rounded bg-rose-600 px-1 text-white">paquet {i + 1} perdu</mark> : <span key={i} className="whitespace-pre-wrap">{r}</span>)}
            </p>
            <p className="mt-3 text-sm">
              {ok.arrived} paquet{ok.arrived > 1 ? "s" : ""} sur {ok.packets}, {ok.resent} renvoi{ok.resent > 1 ? "s" : ""}, {ok.duration} ms simulées. Route : {ok.path.map((n) => NODES[n].name).join(" → ")}.
            </p>
          </div>
        )}
      </div>

      <div className="text-sm">
        <p className="font-semibold">Trois expériences à faire</p>
        <ol className="mt-1 list-decimal space-y-1 pl-5">
          <li>Mets la perte à 30 % et envoie avec TCP, puis avec UDP. Compare le texte reçu et la durée.</li>
          <li>Coupe le lien entre R4 et le serveur. Quelle nouvelle route est choisie ? Pourquoi pas une autre ?</li>
          <li>Combien de liens faut-il couper, au minimum, pour isoler le téléphone ? Que faudrait-il ajouter pour éviter cela ?</li>
        </ol>
      </div>
    </div>
  );
}
