"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PageTitle } from "@/components/ui";
import { applyTheme, useTheme, type ThemePref } from "@/components/Theme";
import { setMotion, useMotionPref, type MotionPref } from "@/components/Mouvement";
import { getData, importData, resetAll, useData } from "@/lib/store";
import { ALL_PAGE_URLS, buildExport, downloadJson } from "@/lib/export";

export default function Parametres() {
  const theme = useTheme();
  const motion = useMotionPref();
  const d = useData();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const [cache, setCache] = useState<{ done: number; total: number } | null>(null);
  const [swReady, setSwReady] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.getRegistration().then((r) => setSwReady(!!r?.active));
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === "CACHE_PROGRESS") setCache({ done: e.data.done, total: e.data.total });
    };
    navigator.serviceWorker.addEventListener("message", onMsg);
    return () => navigator.serviceWorker.removeEventListener("message", onMsg);
  }, []);

  const stamp = new Date().toISOString().slice(0, 10);
  const pendingSync = d.events.filter((e) => !e.synced).length;

  async function cacheAll() {
    const reg = await navigator.serviceWorker.ready;
    setCache({ done: 0, total: ALL_PAGE_URLS.length });
    reg.active?.postMessage({ type: "CACHE_URLS", urls: ALL_PAGE_URLS });
  }

  async function onImport(f: File) {
    try {
      const r = importData(JSON.parse(await f.text()));
      setMsg(r.ok ? "Sauvegarde restaurée." : r.error);
    } catch {
      setMsg("Fichier illisible.");
    }
  }

  return (
    <div className="space-y-6">
      <PageTitle title="Paramètres" />

      <div className="grid grid-cols-2 gap-2 md:hidden">
        <Link href="/cursus" className="btn-ghost">Cursus 3 ans</Link>
        <Link href="/ressources" className="btn-ghost">Ressources</Link>
        <Link href="/actualites" className="btn-ghost">Actualités</Link>
      </div>

      <section className="card">
        <h2 className="font-semibold">Thème</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ["light", "Clair"],
              ["dark", "Sombre"],
              ["system", "Automatique"],
            ] as [ThemePref, string][]
          ).map(([v, l]) => (
            <button key={v} type="button" aria-pressed={theme === v} onClick={() => applyTheme(v)} className={theme === v ? "btn-primary" : "btn-ghost"}>
              {l}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="font-semibold">Animations</h2>
        <p className="mt-1 text-sm text-slate-500">« Automatique » suit le réglage de ton appareil.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {([["oui", "Toujours"], ["auto", "Automatique"], ["non", "Jamais"]] as [MotionPref, string][]).map(([v, l]) => (
            <button key={v} type="button" aria-pressed={motion === v} onClick={() => setMotion(v)} className={motion === v ? "btn-primary" : "btn-ghost"}>{l}</button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="font-semibold">Hors ligne</h2>
        <p className="mt-1 text-sm text-slate-500">
          Tes progrès sont gardés sur cet appareil et l&apos;appli fonctionne sans Internet. Pour lire tous les cours hors ligne, télécharge-les une fois avec une connexion.
        </p>
        <button type="button" className="btn-ghost mt-3" disabled={!swReady} onClick={cacheAll}>
          Télécharger tous les cours ({ALL_PAGE_URLS.length} pages)
        </button>
        {!swReady && <p className="mt-2 text-xs text-slate-500">Disponible sur la version installée/publiée de l&apos;appli.</p>}
        {cache && <p className="mt-2 text-sm" role="status">{cache.done < cache.total ? `Téléchargement… ${cache.done}/${cache.total}` : "Tous les cours sont disponibles hors ligne."}</p>}
        <p className="mt-3 text-xs text-slate-500">Installer l&apos;appli : sur Android, menu du navigateur › « Ajouter à l&apos;écran d&apos;accueil ». Sur PC (Chrome/Edge), icône d&apos;installation dans la barre d&apos;adresse.</p>
      </section>

      <section className="card">
        <h2 className="font-semibold">Mon activité et sauvegarde</h2>
        <p className="mt-1 text-sm text-slate-500">
          L&apos;export contient un résumé lisible (séances, quiz, questions ratées, carnet) et ta sauvegarde complète. Pour que Claude voie où tu en es, envoie ce fichier dans le projet.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn-primary" onClick={() => downloadJson(buildExport(getData()), `azx-activite-${stamp}.json`)}>
            Exporter mon activité
          </button>
          <button type="button" className="btn-ghost" onClick={() => fileRef.current?.click()}>
            Restaurer une sauvegarde
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])} />
        </div>
        {msg && <p className="mt-2 text-sm" role="status">{msg}</p>}
      </section>

      <section className="card">
        <h2 className="font-semibold">Synchronisation entre appareils</h2>
        <p className="mt-1 text-sm text-slate-500">
          Pas encore activée. Elle utilisera un compte Supabase gratuit à ton nom : tes progrès seront alors retrouvés sur PC et téléphone, et Claude pourra lire ton activité directement.
        </p>
        <p className="mt-2 text-sm">Modifications en attente de synchro : <strong>{pendingSync}</strong></p>
      </section>

      <section className="card border-rose-200 dark:border-rose-500/30">
        <h2 className="font-semibold">Tout effacer</h2>
        <p className="mt-1 text-sm text-slate-500">Supprime tous les progrès, notes et le carnet de cet appareil. Exporte d&apos;abord une sauvegarde.</p>
        <button
          type="button"
          className="btn mt-3 border border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-500/40 dark:hover:bg-rose-500/10"
          onClick={() => confirm("Effacer toutes tes données sur cet appareil ? Cette action est définitive.") && resetAll()}
        >
          Effacer mes données
        </button>
      </section>

      <p className="text-center text-xs text-slate-500">AZX DIGITAL UNIVERSITY · V1 · Apprendre. Construire. Maîtriser.</p>
    </div>
  );
}
