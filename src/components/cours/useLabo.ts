"use client";

import { useCallback, useEffect, useState } from "react";
import { loadLabo, type Labo } from "@/lib/labo";

/** Charge le module Rust une seule fois. `failed` : non téléchargé et hors ligne, par exemple. */
export function useLabo() {
  const [labo, setLabo] = useState<Labo | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    loadLabo().then(
      (l) => {
        setLabo(l);
        setFailed(false);
      },
      () => setFailed(true),
    );
  }, []);
  useEffect(load, [load]);
  return { labo, failed, retry: load };
}
