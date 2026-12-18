"use client";

import { useSyncExternalStore } from "react";
import { useHydrated } from "@/lib/store";

export type ThemePref = "light" | "dark" | "system";
const KEY = "azx-theme";

/** Script exécuté avant l'affichage pour éviter un flash de mauvais thème. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${KEY}')||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

const listeners = new Set<() => void>();

function read(): ThemePref {
  try {
    return (localStorage.getItem(KEY) as ThemePref) || "system";
  } catch {
    return "system";
  }
}

export function applyTheme(pref: ThemePref) {
  try {
    localStorage.setItem(KEY, pref);
  } catch {}
  const dark = pref === "dark" || (pref === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  listeners.forEach((l) => l());
}

export function useTheme(): ThemePref {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => "system",
  );
}

export function ThemeToggle() {
  const pref = useTheme();
  const hydrated = useHydrated();
  const isDark = hydrated && document.documentElement.classList.contains("dark");
  return (
    <button
      type="button"
      className="btn-ghost !px-3"
      aria-label={isDark ? "Passer au thème clair" : "Passer au thème sombre"}
      title={`Thème : ${pref === "system" ? "auto" : pref === "dark" ? "sombre" : "clair"}`}
      onClick={() => applyTheme(isDark ? "light" : "dark")}
    >
      <span aria-hidden>{isDark ? "☀️" : "🌙"}</span>
    </button>
  );
}
