"use client";

import { useState } from "react";
import { PROJECT, criterionKey, fieldKey } from "@/content/cours/ordinateur-internet";
import { saveNote, toggleSelfCheck, useData } from "@/lib/store";

export function Projet() {
  const d = useData();
  const [msg, setMsg] = useState("");
  const value = (id: string) => d.notes[fieldKey(id)]?.text ?? "";
  const filled = PROJECT.fields.filter((f) => value(f.id).trim()).length;
  const text = () => [PROJECT.title.toUpperCase(), new Date().toLocaleDateString("fr-FR"), "", ...PROJECT.fields.flatMap((f) => [f.label, value(f.id).trim() || "(à compléter)", ""])].join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text());
      setMsg("Fiche copiée. Tu peux la coller dans WhatsApp ou dans un document.");
    } catch {
      setMsg("La copie a été refusée par le navigateur. Utilise le téléchargement.");
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([text()], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "fiche-diagnostic.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold">{PROJECT.title}</h3>
        <p className="mt-1">{PROJECT.brief}</p>
        <p className="mt-2 text-sm text-slate-500">{PROJECT.privacy} Ta fiche reste sur cet appareil.</p>
      </div>
      <div className="card space-y-4">
        <p className="text-sm text-slate-500">{filled} partie{filled > 1 ? "s" : ""} remplie{filled > 1 ? "s" : ""} sur {PROJECT.fields.length}, enregistrement automatique</p>
        {PROJECT.fields.map((f) => <Field key={f.id} id={fieldKey(f.id)} label={f.label} help={f.help} rows={"long" in f ? 4 : 1} saved={value(f.id)} />)}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-primary min-h-11" onClick={copy}>Copier la fiche</button>
          <button type="button" className="btn-ghost min-h-11" onClick={download}>Télécharger la fiche</button>
        </div>
        <p role="status" className="text-sm">{msg}</p>
      </div>
      <div className="card">
        <h3 className="font-semibold">Vérifie ton travail</h3>
        <ul className="mt-2 space-y-1">
          {PROJECT.criteria.map((c, i) => (
            <li key={c}>
              <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
                <input type="checkbox" className="mt-1 h-5 w-5 accent-indigo-600" checked={!!d.selfChecks[criterionKey(i)]} onChange={(e) => toggleSelfCheck(criterionKey(i), e.target.checked)} />
                <span>{c}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-slate-500">Pour une vraie correction, copie ta fiche et envoie-la à Claude dans ce projet.</p>
      </div>
    </div>
  );
}

/** Enregistre une seconde après la dernière frappe, et tout de suite en quittant le champ. */
function Field({ id, label, help, rows, saved }: { id: string; label: string; help: string; rows: number; saved: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  function change(text: string) {
    setDraft(text);
    if (timer) clearTimeout(timer);
    setTimer(setTimeout(() => saveNote(id, text), 1000));
  }
  function leave() {
    if (timer) clearTimeout(timer);
    if (draft !== null && draft !== saved) saveNote(id, draft);
  }
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">{label}</label>
      <p id={`${id}-aide`} className="text-sm text-slate-500">{help}</p>
      <textarea id={id} aria-describedby={`${id}-aide`} rows={rows} value={draft ?? saved} onChange={(e) => change(e.target.value)} onBlur={leave} className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent p-3 text-base dark:border-slate-700" />
    </div>
  );
}
