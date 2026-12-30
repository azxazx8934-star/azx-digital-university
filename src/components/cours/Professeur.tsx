"use client";

import { useState } from "react";
import { SECTIONS } from "@/content/cours/ordinateur-internet";
import { HELP, buildPrompt, helpLevel } from "@/lib/professeur";
import { useData } from "@/lib/store";

export function Professeur() {
  const d = useData();
  const [topic, setTopic] = useState(SECTIONS[0].title);
  const [question, setQuestion] = useState("");
  const [msg, setMsg] = useState("");
  const level = helpLevel(d);
  const prompt = buildPrompt(d, topic.replace(/^\d+\. /, ""), question);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setMsg("Demande copiée. Ouvre Claude, colle-la et envoie.");
    } catch {
      setMsg("La copie a été refusée. Ouvre « Voir la demande », puis sélectionne le texte.");
    }
  }

  return (
    <div className="space-y-4">
      <p>Ton professeur est Claude, dans ton propre compte. L&apos;application prépare la demande avec ton niveau et tes erreurs. Tu la copies, puis tu discutes avec lui. Il faut une connexion, et rien n&apos;est envoyé sans toi.</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {HELP.map((h, i) => (
          <div key={h.name} className={`rounded-xl border-2 p-3 text-sm ${i === level ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-500/15" : "border-slate-200 text-slate-500 dark:border-slate-700"}`}>
            <p className="font-semibold">{h.name}{i === level && " : ton niveau d'aide"}</p>
            <p className="mt-1">{["Au début : il explique tout.", "Après la moitié des exercices : un indice à la fois.", "Après l'évaluation réussie : il te questionne."][i]}</p>
          </div>
        ))}
      </div>
      <label className="block text-sm font-semibold">
        Sujet
        <select value={topic} onChange={(e) => { setTopic(e.target.value); setMsg(""); }} className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal dark:border-slate-700 dark:bg-slate-900">
          {SECTIONS.map((s) => <option key={s.id}>{s.title}</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Ta question, avec tes mots
        <textarea rows={3} value={question} onChange={(e) => { setQuestion(e.target.value); setMsg(""); }} placeholder="Exemple : je ne comprends pas pourquoi la mémoire vive s'efface." className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent p-3 text-base font-normal dark:border-slate-700" />
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-primary min-h-11" onClick={copy}>1. Copier la demande</button>
        <a className="btn-ghost min-h-11" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">2. Ouvrir Claude</a>
      </div>
      <p role="status" className="min-h-5 text-sm">{msg}</p>
      <details className="rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800/60">
        <summary className="cursor-pointer font-semibold">Voir la demande</summary>
        <p className="mt-2 whitespace-pre-wrap">{prompt}</p>
      </details>
      <p className="text-sm text-slate-500">Une IA peut se tromper avec assurance. Vérifie une réponse importante dans le cours ou dans un des liens proposés à l&apos;étape 2.</p>
    </div>
  );
}
