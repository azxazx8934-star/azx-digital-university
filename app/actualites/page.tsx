"use client";

import Link from "next/link";
import { PageTitle } from "@/components/ui";
import { formatDate, useNews } from "@/components/NewsPreview";
import { CHANGELOG } from "@/content/changelog";
import { NEWS_SOURCES } from "@/content/news-sources";

export default function Actualites() {
  const { data, status } = useNews();
  return (
    <div className="space-y-6">
      <PageTitle title="Actualités" sub="Nouveaux cours de l'école et actualités tech venues d'Internet." />

      <section className="card">
        <h2 className="font-semibold">Nouveautés de l&apos;école</h2>
        <ul className="mt-3 space-y-3">
          {CHANGELOG.map((c) => (
            <li key={c.id}>
              <Link href={c.href} className="font-medium hover:underline">{c.title}</Link>
              <span className="ml-2 text-xs text-slate-500">{c.date}</span>
              <p className="text-sm text-slate-600 dark:text-slate-300">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Actualités tech</h2>
          {data && <span className="text-xs text-slate-500">Mis à jour le {new Date(data.updatedAt).toLocaleString("fr-FR")}</span>}
        </div>
        {status === "offline" && <p className="mt-2 text-sm text-amber-600">Hors ligne : dernière version enregistrée.</p>}
        {!data && status === "loading" && <p className="mt-3 text-sm text-slate-500">Chargement…</p>}
        {!data && (status === "error" || status === "offline") && <p className="mt-3 text-sm text-slate-500">Impossible de charger les actualités pour le moment.</p>}
        {data && (
          <ul className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
            {data.items.map((n) => (
              <li key={n.link} className="py-3">
                <a href={n.link} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">{n.title}</a>
                <p className="mt-0.5 text-xs text-slate-500">{n.topic} · {n.source} · {formatDate(n.date)}</p>
              </li>
            ))}
          </ul>
        )}
        {data && data.failed.length > 0 && <p className="mt-3 text-xs text-slate-500">Sources indisponibles : {data.failed.join(", ")}.</p>}
        <p className="mt-4 text-xs text-slate-500">Sources : {NEWS_SOURCES.map((s) => s.name).join(", ")}. Vérifie toujours une information importante à la source.</p>
      </section>
    </div>
  );
}
