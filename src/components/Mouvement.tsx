"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MOTION_KEY as KEY } from "@/lib/init";

/** Animations : « auto » suit le réglage du téléphone, « oui » et « non » le remplacent dans l'application. */
export type MotionPref = "auto" | "oui" | "non";

const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

function read(): MotionPref {
  try {
    return (localStorage.getItem(KEY) as MotionPref) || "auto";
  } catch {
    return "auto";
  }
}

export const motionOn = () => document.documentElement.dataset.motion !== "off";
export const useMotionPref = () => useSyncExternalStore<MotionPref>(subscribe, read, () => "auto");
export const useMotion = () => useSyncExternalStore(subscribe, motionOn, () => true);

export function setMotion(p: MotionPref) {
  try {
    localStorage.setItem(KEY, p);
  } catch {}
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.dataset.motion = p === "oui" || (p === "auto" && !reduce) ? "on" : "off";
  listeners.forEach((l) => l());
}

/** Prévient quand le téléphone a coupé les animations, et permet de les remettre ici. */
export function MotionNotice() {
  const on = useMotion();
  const pref = useMotionPref();
  if (on || pref !== "auto") return null;
  return (
    <div className="card flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm">Ton appareil demande de réduire les animations. L&apos;application est donc immobile.</p>
      <button type="button" className="btn-primary min-h-11" onClick={() => setMotion("oui")}>Activer les animations</button>
    </div>
  );
}

/** Compteur qui avance tant que l'élément est visible. Immobile sur `still` si les animations sont coupées. */
export function useTick(ms: number, still = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useMotion();
  const [seen, setSeen] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (!on || !seen) return;
    const t = setInterval(() => setTick((x) => x + 1), ms);
    return () => clearInterval(t);
  }, [on, seen, ms]);
  return { ref, tick: on ? tick : still };
}
