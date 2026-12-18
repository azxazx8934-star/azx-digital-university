import type { Metadata } from "next";
import { RESOURCES, VIDEO_TIPS } from "@/content/resources";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Ressources" };

export default function Ressources() {
  return (
    <div className="space-y-6">
      <PageTitle title="Bibliothèque de ressources" sub="Des compléments au cours. Les cours de référence sont souvent en anglais : active les sous-titres, puis reviens aux explications françaises." />
      {RESOURCES.map((g) => (
        <section key={g.group} className="card">
          <h2 className="font-semibold">{g.group}</h2>
          <ul className="mt-2 space-y-2">
            {g.items.map((r) => (
              <li key={r.url} className="text-sm">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline dark:text-indigo-400">{r.title}</a>
                <span className="ml-2 text-xs text-slate-500">{r.lang === "en" ? "anglais" : "français"}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="card">
        <h2 className="font-semibold">Comment choisir une vidéo</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {VIDEO_TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
