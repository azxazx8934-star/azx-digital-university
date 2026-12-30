import { Girafe, type Pose } from "./Girafe";
import type { LessonState } from "@/lib/store";
import { STATE_LABEL } from "@/lib/store";

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

const STATE_STYLE: Record<LessonState, string> = {
  consulte: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  compris: "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300",
  valide: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300",
};

export function StateBadge({ state }: { state?: LessonState }) {
  if (!state) return <span className="rounded-full border border-dashed border-slate-300 px-2 py-0.5 text-xs text-slate-400 dark:border-slate-700">À faire</span>;
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATE_STYLE[state]}`}>{STATE_LABEL[state]}</span>;
}

export function VerifyBadge({ source }: { source: "pdf" | "a-verifier" }) {
  if (source === "pdf") return <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">Cours du PDF</span>;
  return (
    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800 dark:bg-amber-500/20 dark:text-amber-300" title="Rédigé par Claude à partir du programme du PDF : à relire avant de le considérer comme validé.">
      À vérifier
    </span>
  );
}

export function PageTitle({ title, sub, pose }: { title: string; sub?: string; pose?: Pose }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-3">
      <div><h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
      {sub && <p className="mt-1 text-slate-500 dark:text-slate-400">{sub}</p>}</div>
      {pose && <Girafe pose={pose} className="w-24 shrink-0 md:w-32" />}
    </div>
  );
}
