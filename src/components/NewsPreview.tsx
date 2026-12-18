"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NewsItem } from "@/lib/rss";

const CACHE = "azx-news-cache";

export interface NewsPayload {
  updatedAt: string;
  items: NewsItem[];
  failed: string[];
}

/** Charge les actualités ; hors ligne, réaffiche la dernière version reçue. */
export function useNews() {
  const [data, setData] = useState<NewsPayload | null>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "offline" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      try {
        const c = localStorage.getItem(CACHE);
        if (c && !cancelled) setData((cur) => cur ?? JSON.parse(c));
      } catch {}
    });
    fetch("/api/news")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: NewsPayload) => {
        if (cancelled) return;
        setData(j);
        setStatus("ok");
        try {
          localStorage.setItem(CACHE, JSON.stringify(j));
        } catch {}
      })
      .catch(() => !cancelled && setStatus(navigator.onLine ? "error" : "offline"));
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, status };
}

export function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

export function NewsPreview() {
  const { data, status } = useNews();
  return (
    <div className="card">
      <div className="flex items-baseline justify-between">
        <h2 className="font-semibold">Actualités tech</h2>
        <Link href="/actualites" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">Tout voir</Link>
      </div>
      {!data && status === "loading" && <p className="mt-3 text-sm text-slate-500">Chargement…</p>}
      {!data && status !== "loading" && <p className="mt-3 text-sm text-slate-500">Actualités indisponibles pour le moment{status === "offline" ? " (hors ligne)" : ""}.</p>}
      {data && (
        <ul className="mt-3 space-y-2">
          {data.items.slice(0, 4).map((n) => (
            <li key={n.link} className="text-sm">
              <a href={n.link} target="_blank" rel="noopener noreferrer" className="hover:underline">{n.title}</a>
              <span className="ml-2 text-xs text-slate-500">{n.source} · {formatDate(n.date)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
