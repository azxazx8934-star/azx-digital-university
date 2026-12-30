import { LESSONS, WEEKS } from "@/content/formation";
import { quizId, lessonId } from "@/content/types";
export { bestStreak, weekActivity } from "./week";
import type { AppData, LessonState } from "./store";
import { STATE_RANK } from "./store";

export function lessonState(d: AppData, id: string): LessonState | undefined {
  return d.lessons[id]?.state;
}

export function counts(d: AppData, ids: string[] = LESSONS.map((l) => l.id)) {
  let consulte = 0;
  let compris = 0;
  let valide = 0;
  for (const id of ids) {
    const s = d.lessons[id]?.state;
    if (!s) continue;
    if (STATE_RANK[s] >= 1) consulte++;
    if (STATE_RANK[s] >= 2) compris++;
    if (STATE_RANK[s] >= 3) valide++;
  }
  return { total: ids.length, consulte, compris, valide };
}

export function weekLessonIds(week: number) {
  const w = WEEKS.find((x) => x.num === week);
  return w ? w.days.map((d) => lessonId(week, d.num)) : [];
}

export function bestQuiz(d: AppData, week: number) {
  const a = d.quizzes[quizId(week)] ?? [];
  if (!a.length) return undefined;
  return a.reduce((b, x) => (x.score / x.total > b.score / b.total ? x : b));
}

/** Séance du jour : la première séance non validée, dans l'ordre du programme. */
export function todayLesson(d: AppData) {
  return LESSONS.find((l) => d.lessons[l.id]?.state !== "valide") ?? LESSONS[LESSONS.length - 1];
}

/** Nombre de jours consécutifs (jusqu'à aujourd'hui ou hier) avec au moins une activité. */
export function streak(d: AppData) {
  const days = new Set(d.events.map((e) => e.at.slice(0, 10)));
  const day = new Date();
  const key = (x: Date) => x.toISOString().slice(0, 10);
  if (!days.has(key(day))) day.setUTCDate(day.getUTCDate() - 1);
  let n = 0;
  while (days.has(key(day))) {
    n++;
    day.setUTCDate(day.getUTCDate() - 1);
  }
  return n;
}

export function pct(a: number, b: number) {
  return b === 0 ? 0 : Math.round((a / b) * 100);
}
