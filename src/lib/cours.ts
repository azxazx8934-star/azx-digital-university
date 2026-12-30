import { COURSE_QUIZ, PASS, STEPS, stepKey } from "@/content/cours/ordinateur-internet";
import type { AppData } from "./store";

export function courseProgress(d: AppData) {
  const done = STEPS.filter((s) => d.selfChecks[stepKey(s.num)]).length;
  const next = STEPS.find((s) => !d.selfChecks[stepKey(s.num)])?.num ?? STEPS.length;
  const attempts = d.quizzes[COURSE_QUIZ] ?? [];
  const best = attempts.length ? Math.max(...attempts.map((a) => a.score)) : undefined;
  return { done, total: STEPS.length, next, best, passed: (best ?? 0) >= PASS };
}

export const duration = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${String(min % 60).padStart(2, "0")}` : ""}`);
