/** Seule la date des actions compte ici. */
type Log = { events: { at: string }[] };

/** Les sept jours de la semaine en cours (lundi à dimanche) avec le nombre d'actions enregistrées. Jours UTC, comme `streak`. */
export function weekActivity(d: Log, today = new Date()) {
  const per = new Map<string, number>();
  for (const e of d.events) per.set(e.at.slice(0, 10), (per.get(e.at.slice(0, 10)) ?? 0) + 1);
  const monday = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - ((today.getUTCDay() + 6) % 7));
  return ["L", "M", "M", "J", "V", "S", "D"].map((letter, i) => {
    const key = new Date(monday + i * 86400000).toISOString().slice(0, 10);
    return { letter, count: per.get(key) ?? 0, today: key === today.toISOString().slice(0, 10) };
  });
}

/** Plus longue suite de jours d'activité : un tampon gagné n'est pas perdu quand la série s'arrête. */
export function bestStreak(d: Log) {
  let best = 0, run = 0, prev = 0;
  for (const k of [...new Set(d.events.map((e) => e.at.slice(0, 10)))].sort()) {
    const t = Date.parse(k);
    run = t - prev === 86400000 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return best;
}
