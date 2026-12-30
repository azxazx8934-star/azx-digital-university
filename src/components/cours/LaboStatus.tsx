export function LaboStatus({ failed, retry }: { failed: boolean; retry: () => void }) {
  if (!failed) return <p className="text-sm text-slate-500" role="status">Chargement du laboratoire…</p>;
  return (
    <div className="rounded-xl bg-amber-100 p-3 text-sm text-amber-900 dark:bg-amber-500/15 dark:text-amber-200" role="alert">
      Le laboratoire n&apos;a pas pu se charger. Connecte-toi à Internet une première fois, puis réessaie.
      <button type="button" className="btn-ghost ml-2" onClick={retry}>Réessayer</button>
    </div>
  );
}
