"use client";

import Link from "next/link";
import { useState } from "react";
import { LESSONS, getLesson } from "@/content/formation";
import { addJournalEntry, deleteJournalEntry, useData } from "@/lib/store";
import { PageTitle } from "@/components/ui";

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function Carnet() {
  const d = useData();
  const [date, setDate] = useState(today());
  const [lessonId, setLessonId] = useState("");
  const [understood, setUnderstood] = useState("");
  const [difficult, setDifficult] = useState("");
  const [result, setResult] = useState("");
  const [msg, setMsg] = useState("");

  const effectiveLesson = lessonId || d.lastLessonId || "";
  const notes = Object.entries(d.notes)
    .filter(([, n]) => n.text.trim())
    .sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!understood.trim() && !difficult.trim() && !result.trim()) {
      setMsg("Écris au moins une ligne avant d'enregistrer.");
      return;
    }
    addJournalEntry({ date, lessonId: effectiveLesson || undefined, understood: understood.trim(), difficult: difficult.trim(), result: result.trim() });
    setUnderstood("");
    setDifficult("");
    setResult("");
    setMsg("Séance enregistrée dans ton carnet.");
  }

  return (
    <div className="space-y-6">
      <PageTitle title="Carnet de progression" sub="Pour chaque séance : la date, ce que tu as compris, ce qui reste difficile et le résultat de ton exercice." pose="lit" />

      <form onSubmit={submit} className="card space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="font-medium">Date</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent p-2 dark:border-slate-700" />
          </label>
          <label className="block text-sm">
            <span className="font-medium">Séance</span>
            <select value={effectiveLesson} onChange={(e) => setLessonId(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent p-2 dark:border-slate-700 dark:bg-slate-900">
              <option value="">— Aucune en particulier —</option>
              {LESSONS.map((l) => (
                <option key={l.id} value={l.id}>S{l.week.num} J{l.day.num} — {l.day.title}</option>
              ))}
            </select>
          </label>
        </div>
        {[
          { label: "Ce que j'ai compris", v: understood, set: setUnderstood },
          { label: "Ce qui reste difficile", v: difficult, set: setDifficult },
          { label: "Résultat de mon exercice", v: result, set: setResult },
        ].map((f) => (
          <label key={f.label} className="block text-sm">
            <span className="font-medium">{f.label}</span>
            <textarea value={f.v} onChange={(e) => f.set(e.target.value)} rows={2} className="mt-1 w-full rounded-xl border border-slate-300 bg-transparent p-2 dark:border-slate-700" />
          </label>
        ))}
        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary">Enregistrer la séance</button>
          {msg && <span className="text-sm text-slate-500" role="status">{msg}</span>}
        </div>
      </form>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Mes séances ({d.journal.length})</h2>
        {d.journal.length === 0 && <p className="text-sm text-slate-500">Aucune séance enregistrée pour l&apos;instant.</p>}
        {d.journal.map((j) => {
          const l = j.lessonId ? getLesson(j.lessonId) : undefined;
          return (
            <div key={j.id} className="card !p-4 text-sm">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold">
                  {new Date(j.date + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
                  {l && (
                    <Link href={`/formation/${l.week.num}/${l.day.num}`} className="ml-2 font-normal text-indigo-600 hover:underline dark:text-indigo-400">
                      S{l.week.num} J{l.day.num}
                    </Link>
                  )}
                </p>
                <button
                  type="button"
                  className="text-xs text-slate-400 hover:text-rose-500"
                  onClick={() => confirm("Supprimer cette entrée du carnet ?") && deleteJournalEntry(j.id)}
                >
                  Supprimer
                </button>
              </div>
              {j.understood && <p className="mt-2"><span className="text-slate-500">Compris :</span> {j.understood}</p>}
              {j.difficult && <p className="mt-1"><span className="text-slate-500">Difficile :</span> {j.difficult}</p>}
              {j.result && <p className="mt-1"><span className="text-slate-500">Résultat :</span> {j.result}</p>}
            </div>
          );
        })}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Notes par séance ({notes.length})</h2>
        {notes.length === 0 && <p className="text-sm text-slate-500">Tes notes écrites dans les séances apparaîtront ici.</p>}
        {notes.map(([id, n]) => {
          const l = getLesson(id);
          if (!l) return null;
          return (
            <Link key={id} href={`/formation/${l.week.num}/${l.day.num}`} className="card block !p-4 text-sm transition hover:border-indigo-300">
              <p className="font-semibold">S{l.week.num} J{l.day.num} — {l.day.title}</p>
              <p className="mt-1 line-clamp-3 whitespace-pre-line text-slate-600 dark:text-slate-300">{n.text}</p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
