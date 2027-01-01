"use client";

import { useEffect, useState } from "react";
import type { GermanLesson } from "@/content/programme/types";

/** Voix allemande de l'appareil. « inconnu » tant que la liste n'est pas chargée. */
function useGermanVoice() {
  const [state, setState] = useState<"inconnu" | "oui" | "non">("inconnu");
  useEffect(() => {
    const synth = window.speechSynthesis;
    const read = () => {
      const voices = synth?.getVoices() ?? [];
      if (voices.length) setState(voices.some((v) => v.lang.toLowerCase().startsWith("de")) ? "oui" : "non");
    };
    const t = setTimeout(() => { read(); setState((s) => (s === "inconnu" ? "non" : s)); }, 1500);
    synth?.addEventListener?.("voiceschanged", read);
    return () => { clearTimeout(t); synth?.removeEventListener?.("voiceschanged", read); };
  }, []);
  return state;
}

function say(texts: string[]) {
  const synth = window.speechSynthesis;
  if (!synth) return;
  synth.cancel();
  const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith("de"));
  for (const t of texts) {
    const u = new SpeechSynthesisUtterance(t.replace("…", ", "));
    u.lang = "de-DE";
    u.rate = 0.8;
    if (voice) u.voice = voice;
    synth.speak(u);
  }
}

export function Mots({ words }: { words: GermanLesson["words"] }) {
  const voice = useGermanVoice();
  const [hidden, setHidden] = useState(false);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-ghost min-h-11" disabled={voice === "non"} onClick={() => say(words.map((w) => w.de))}>Tout écouter</button>
        <button type="button" className="btn-ghost min-h-11" aria-pressed={hidden} onClick={() => { setHidden(!hidden); setShown({}); }}>{hidden ? "Montrer le français" : "Cacher le français"}</button>
      </div>
      {voice === "non" && <p className="mt-2 text-sm text-slate-500">Ton appareil n&apos;a pas de voix allemande. Sur Android : Paramètres, puis cherche « Synthèse vocale » et télécharge l&apos;allemand. En attendant, utilise le tableau des sons de la première leçon.</p>}
      <ul className="mt-3 divide-y divide-slate-200 dark:divide-slate-700">
        {words.map((w) => (
          <li key={w.de} className="flex items-center gap-2 py-1">
            <button type="button" aria-label={`Écouter ${w.de}`} disabled={voice === "non"} onClick={() => say([w.de])} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-indigo-600 disabled:opacity-30 dark:text-indigo-300">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" /></svg>
            </button>
            <strong lang="de" className="min-w-0 flex-1 break-words">{w.de}</strong>
            {hidden && !shown[w.de] ? (
              <button type="button" className="min-h-11 flex-1 text-left text-sm text-indigo-600 underline dark:text-indigo-300" onClick={() => setShown({ ...shown, [w.de]: true })}>Voir</button>
            ) : (
              <span className="min-w-0 flex-1">{w.fr}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
