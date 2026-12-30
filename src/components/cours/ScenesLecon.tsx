"use client";

import { useTick } from "@/components/Mouvement";

/** Une petite animation en boucle pour chaque partie du cours. Elle s'arrête hors de l'écran. */

const box = "grid place-items-center rounded-xl border-2 text-center text-sm font-semibold transition-all duration-500";
const off = "border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900";
const lit = "border-indigo-600 bg-indigo-600 text-onaccent scale-105";
const cell = (on: boolean) => `${box} ${on ? lit : off}`;

function Pieces({ t }: { t: number }) {
  const s = t % 5;
  const names = ["Stockage", "Mémoire", "Processeur", "Écran"];
  const say = ["La photo dort dans le stockage.", "Elle est copiée dans la mémoire vive.", "Le processeur prépare l'image.", "L'écran l'affiche.", "Terminé, en une fraction de seconde."];
  return (
    <>
      <div className="relative grid grid-cols-4 gap-2 pt-9">
        <div className="absolute top-0 left-0 w-1/4 text-center transition-transform duration-700 ease-in-out" style={{ transform: `translateX(${Math.min(s, 3) * 100}%)` }}>
          <svg viewBox="0 0 34 26" className="inline-block h-8" aria-hidden><rect x="1" y="1" width="32" height="24" rx="3" fill="var(--nuage)" stroke="var(--trait)" strokeWidth="2" /><circle cx="10" cy="9" r="3" fill="var(--astre)" /><path d="M2 23l9-9 6 5 6-8 9 12z" fill="var(--terre)" /></svg>
        </div>
        {names.map((n, i) => <div key={n} className={`${cell(i === Math.min(s, 3))} h-14 !text-[11px] sm:!text-sm`}>{n}</div>)}
      </div>
      <Say>{say[s]}</Say>
    </>
  );
}

function Octets({ t }: { t: number }) {
  const n = (t + 65) % 256;
  return (
    <>
      <div className="grid grid-cols-8 gap-1">
        {[128, 64, 32, 16, 8, 4, 2, 1].map((w) => (
          <div key={w} className={`${box} h-16 !duration-200 ${n & w ? "border-indigo-600 bg-indigo-600 text-onaccent" : off}`}><span className="text-xs font-normal">{w}</span><span className="text-lg">{n & w ? 1 : 0}</span></div>
        ))}
      </div>
      <Say>Le compteur avance d&apos;un à chaque fois. Maintenant : <strong>{n}</strong>{n > 32 && n < 127 ? `, le code de « ${String.fromCharCode(n)} »` : ""}.</Say>
    </>
  );
}

const PROG = ["METTRE A 7", "METTRE B 5", "AJOUTER A B", "AFFICHER A"];
function Processeur({ t }: { t: number }) {
  const line = Math.floor(t / 3) % 4;
  const phase = t % 3;
  const done = line * 3 + phase;
  const a = done >= 8 ? 12 : done >= 2 ? 7 : 0;
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1 rounded-xl bg-slate-900 p-2 font-mono text-xs text-white sm:text-sm">
          {PROG.map((p, i) => <div key={p} className={`rounded px-2 py-1 transition-colors ${i === line ? "bg-indigo-600 text-onaccent" : ""}`}>{p}</div>)}
        </div>
        <div className="grid gap-1.5">
          {["Chercher", "Comprendre", "Exécuter"].map((x, i) => <div key={x} className={`${cell(i === phase)} py-1`}>{x}</div>)}
        </div>
      </div>
      <Say>A = <strong>{a}</strong>, B = <strong>{done >= 5 ? 5 : 0}</strong>, écran : <strong>{done >= 11 ? "12" : "vide"}</strong></Say>
    </>
  );
}

function Systeme({ t }: { t: number }) {
  const apps = ["Musique", "Messages", "Carte", "Photos"];
  const i = t % 4;
  return (
    <>
      <div className="grid grid-cols-4 gap-2">{apps.map((x, k) => <div key={x} className={`${cell(k === i)} h-12 !text-[11px] sm:!text-sm`}>{x}</div>)}</div>
      <div className="relative h-7"><span className="absolute inset-y-0 w-1/4 transition-transform duration-500" style={{ transform: `translateX(${i * 100}%)` }}><span className="mx-auto block h-full w-1.5 bg-indigo-600" /></span></div>
      <div className={`${box} border-slate-800 bg-slate-800 py-3 text-white dark:border-slate-600 dark:bg-slate-700`}>Système d&apos;exploitation</div>
      <Say>Il donne le processeur à <strong>{apps[i]}</strong> un court instant, puis à l&apos;application suivante.</Say>
    </>
  );
}

function Reseau() {
  const net = [[30, 60], [110, 25], [110, 95], [200, 25], [200, 95], [290, 60]];
  const wires = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 4], [3, 5], [4, 5]];
  return (
    <>
      <svg viewBox="0 0 320 120" className="block w-full" aria-hidden>
        {wires.map(([a, b], i) => <line key={i} x1={net[a][0]} y1={net[a][1]} x2={net[b][0]} y2={net[b][1]} stroke="var(--trait)" strokeWidth="2.500" opacity=".45" />)}
        {["M30 60L110 25L200 25L290 60", "M290 60L200 95L110 95L30 60", "M30 60L110 25L200 95L290 60"].flatMap((d, i) => [0, 1].map((k) => <circle key={`${i}${k}`} r="6" className="lecon-route" style={{ offsetPath: `path("${d}")`, animationDelay: `${-i * 1.1 - k * 2}s`, fill: i === 1 ? "var(--retour)" : "var(--aller)" }} />))}
        {net.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 5 ? 11 : 16} fill={i % 5 ? "var(--mer)" : "var(--trait)"} />)}
      </svg>
      <Say>Toi à gauche, un serveur à droite. Entre les deux, chaque carrefour est un routeur.</Say>
    </>
  );
}

function Dns({ t }: { t: number }) {
  const s = t % 14;
  const name = "exemple.com";
  return (
    <>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className={`${box} ${off} h-16 font-mono`}><span>{name.slice(0, Math.min(name.length, s + 2))}{s < 9 && <span className="lecon-curseur">|</span>}</span></div>
        <span className={`text-2xl transition-all duration-500 ${s >= 10 ? "translate-x-0 text-indigo-600 dark:text-indigo-400" : "-translate-x-1 opacity-30"}`} aria-hidden>→</span>
        <div className={`${cell(s >= 11)} h-16 font-mono`}>{s >= 11 ? "192.0.2.10" : "?"}</div>
      </div>
      <Say>{s < 10 ? "Tu écris un nom." : "L'annuaire DNS le traduit en adresse IP."}</Say>
    </>
  );
}

function Paquets({ t }: { t: number }) {
  const s = t % 7;
  const say = ["Le message « SALUT ! » attend.", "Il est découpé en trois paquets.", "Les paquets partent.", "Le paquet 2 s'est perdu en route.", "TCP le remarque et le renvoie.", "Tout est arrivé.", "Le message est remis dans l'ordre."];
  const left = (i: number) => (s < 2 ? 4 + i * (s ? 13 : 9.8) : s === 2 ? 34 + i * 13 : i === 1 && s === 3 ? 47 : i === 1 && s === 4 ? 4 : 60 + i * (s === 6 ? 9.8 : 13));
  return (
    <>
      <div className="relative h-20 rounded-xl bg-slate-100 dark:bg-slate-800">
        {["SA", "LU", "T !"].map((x, i) => {
          const lost = i === 1 && s === 3;
          return <span key={x} className={`absolute top-6 grid h-9 w-[10%] place-items-center rounded-md text-xs sm:text-sm font-bold text-white transition-all duration-700 ${lost ? "translate-y-7 rotate-45 bg-rose-600 opacity-60" : "bg-cyan-600"}`} style={{ left: `${left(i)}%` }}>{x}</span>;
        })}
      </div>
      <Say>{say[s]}</Say>
    </>
  );
}

function Serveurs({ t }: { t: number }) {
  const s = t % 6;
  const back = s >= 3;
  return (
    <>
      <div className="grid grid-cols-[5rem_1fr_5rem] items-center gap-1">
        <div className={`${cell(s === 0 || s === 5)} h-16`}>Client</div>
        <div className="relative h-10"><span className={`absolute top-1 w-3/5 whitespace-nowrap rounded-lg px-1 py-1.5 text-center text-xs font-bold text-white transition-all duration-1000 ease-in-out ${back ? "bg-emerald-700" : "bg-cyan-600"}`} style={{ left: s === 0 || s >= 4 ? "0%" : "40%" }}>{back ? "200, page" : "page ?"}</span></div>
        <div className={`${cell(s === 2 || s === 3)} h-16`}>Serveur</div>
      </div>
      <Say>{["Le client prépare sa demande.", "La demande voyage.", "Le serveur cherche la page.", "Il répond : 200, tout va bien.", "La réponse revient.", "Le navigateur affiche la page."][s]}</Say>
    </>
  );
}

function Vitesse() {
  return (
    <div className="space-y-3">
      {[["Gros débit, grande latence", 14, 6, 4.2], ["Petit débit, petite latence", 5, 1, 1.1]].map(([label, h, lanes, sec]) => (
        <div key={label as string}>
          <p className="text-sm font-semibold">{label}</p>
          <div className="lecon-piste mt-1 flex flex-col justify-around rounded-md bg-slate-800 dark:bg-slate-950" style={{ height: `${(h as number) / 4}rem` }}>
            {Array.from({ length: lanes as number }, (_, i) => <span key={i} className="lecon-auto" style={{ animationDuration: `${sec}s`, animationDelay: `${-i * 0.13}s` }} />)}
          </div>
        </div>
      ))}
      <Say>En haut, beaucoup de données arrivent ensemble, mais tard. En bas, peu de données, mais très vite.</Say>
    </div>
  );
}

function Say({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 min-h-10 text-sm">{children}</p>;
}

const SCENES: Record<string, { ms: number; still: number; view: (p: { t: number }) => React.ReactNode }> = {
  pieces: { ms: 1300, still: 3, view: Pieces },
  octets: { ms: 900, still: 0, view: Octets },
  processeur: { ms: 1000, still: 11, view: Processeur },
  systeme: { ms: 1100, still: 1, view: Systeme },
  reseau: { ms: 60000, still: 0, view: Reseau },
  adresses: { ms: 420, still: 12, view: Dns },
  paquets: { ms: 1500, still: 6, view: Paquets },
  serveurs: { ms: 1300, still: 3, view: Serveurs },
  vitesse: { ms: 60000, still: 0, view: Vitesse },
};

export function SceneLecon({ id }: { id: string }) {
  const { ms, still, view: View } = SCENES[id];
  const { ref, tick } = useTick(ms, still);
  return <div ref={ref} className="my-4 overflow-hidden rounded-2xl border border-slate-200 p-4 dark:border-slate-700"><View t={tick} /></div>;
}
