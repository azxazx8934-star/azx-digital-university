"use client";

import Link from "next/link";
import { getWeek } from "@/content/formation";
import { lessonId } from "@/content/types";
import { useData } from "@/lib/store";
import { bestQuiz, counts, pct } from "@/lib/progress";
import { ProgressBar, StateBadge, VerifyBadge } from "@/components/ui";

export function WeekView({ num }: { num: number }) {
  const w = getWeek(num)!;
  const d = useData();
  const ids = w.days.map((x) => lessonId(w.num, x.num));
  const c = counts(d, ids);
  const q = bestQuiz(d, w.num);
  return (
    <div className="space-y-6">
      <div>
        <Link href="/formation" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Formation 3 mois</Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-500">Semaine {w.num} · Mois {w.month} · {w.code}</span>
          <VerifyBadge source={w.source} />
        </div>
        <h1 className="mt-1 text-2xl font-bold md:text-3xl">{w.title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{w.notions}</p>
      </div>

      {w.source === "a-verifier" && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          Le programme de cette semaine vient de ton PDF. Les explications, exercices et le quiz ont été rédigés par Claude : relis-les et signale ce qui te paraît faux ou flou.
        </p>
      )}

      <div className="card">
        <div className="flex justify-between text-sm">
          <span className="font-medium">{c.valide} / {c.total} séances validées</span>
          <span className="text-slate-500">{c.compris} comprises · {c.consulte} consultées</span>
        </div>
        <ProgressBar value={pct(c.valide, c.total)} className="mt-2" />
        <p className="mt-3 text-sm"><strong>Livrable attendu :</strong> {w.deliverable}</p>
      </div>

      <ol className="space-y-2">
        {w.days.map((day) => (
          <li key={day.num}>
            <Link href={`/formation/${w.num}/${day.num}`} className="card flex items-center gap-4 !p-4 transition hover:border-indigo-300 dark:hover:border-indigo-500/50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 font-bold dark:bg-slate-800">J{day.num}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{day.title}</span>
                <span className="block truncate text-sm text-slate-500">{day.plan}</span>
              </span>
              <StateBadge state={d.lessons[lessonId(w.num, day.num)]?.state} />
            </Link>
          </li>
        ))}
      </ol>

      <Link href={`/formation/${w.num}/evaluation`} className="card flex items-center justify-between transition hover:border-indigo-300 dark:hover:border-indigo-500/50">
        <span>
          <span className="block font-semibold">Évaluation de la semaine</span>
          <span className="block text-sm text-slate-500">{w.quiz.length} questions avec corrections{w.openQuestions ? " · exercices de compréhension" : ""}</span>
        </span>
        <span className="text-sm font-medium">{q ? `Meilleur : ${q.score}/${q.total}` : "À passer →"}</span>
      </Link>

      <p className="text-sm text-slate-500">À la fin de la semaine, vérifie que tu peux expliquer les notions sans lire tes notes. Si tu bloques, reprends l&apos;exercice : avancer vite sans comprendre n&apos;est pas l&apos;objectif.</p>
    </div>
  );
}
