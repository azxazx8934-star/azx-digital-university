import { LESSONS, WEEKS, getLesson } from "@/content/formation";
import { lessonId, quizId } from "@/content/types";
import type { AppData } from "./store";
import { COURSE, COURSE_QUIZ, CHALLENGES, EXERCISES, PROJECT, QUIZ, STEPS, challengeKey, exerciseKey, fieldKey, stepKey } from "@/content/cours/ordinateur-internet";
import { counts, streak } from "./progress";
import { SESSIONS } from "@/content/programme";
import { blockDone, currentSession, programmeProgress, scoreKey } from "./programme";

/**
 * Export lisible de l'activité, conçu pour être lu par Claude (ou un humain).
 * Le champ `data` contient la sauvegarde complète (réimportable depuis Paramètres).
 */
export function buildExport(d: AppData) {
  const c = counts(d);
  const weeks = WEEKS.map((w) => {
    const ids = w.days.map((x) => lessonId(w.num, x.num));
    const wc = counts(d, ids);
    const attempts = d.quizzes[quizId(w.num)] ?? [];
    return {
      semaine: w.num,
      code: w.code,
      titre: w.title,
      seances: w.days.map((x) => ({
        jour: x.num,
        titre: x.title,
        etat: d.lessons[lessonId(w.num, x.num)]?.state ?? "a_faire",
        note: d.notes[lessonId(w.num, x.num)]?.text || undefined,
      })),
      validees: `${wc.valide}/${wc.total}`,
      quiz: attempts.map((a) => ({
        date: a.at,
        score: `${a.score}/${a.total}`,
        questions_ratees: a.wrong.map((id) => w.quiz.find((q) => q.id === id)?.q ?? id),
      })),
    };
  });
  const t = currentSession(d);
  const p = programmeProgress(d);
  const last = (key: string) => {
    const a = d.quizzes[key]?.at(-1);
    return a && `${a.score}/${a.total}`;
  };
  return {
    app: "AZX DIGITAL UNIVERSITY",
    format: "azx-activity-v1",
    exporte_le: new Date().toISOString(),
    resume: {
      seances_total: c.total,
      consultees: c.consulte,
      comprises: c.compris,
      validees: c.valide,
      serie_jours: streak(d),
      programme: `${p.done}/${p.total} séances terminées`,
      prochaine_seance: `S${t.week.num} J${t.day.num} — ${t.day.title}`,
      derniere_seance_ouverte: d.lastLessonId ? `${d.lastLessonId} — ${getLesson(d.lastLessonId)?.day.title ?? ""}` : null,
      entrees_carnet: d.journal.length,
      evenements: d.events.length,
    },
    cours_interactifs: [
      {
        titre: COURSE.title,
        etapes_terminees: STEPS.filter((s) => d.selfChecks[stepKey(s.num)]).map((s) => s.title),
        exercices_reussis: EXERCISES.filter((e) => d.selfChecks[exerciseKey(e.id)]).map((e) => e.title),
        defis_reussis: CHALLENGES.filter((c) => d.selfChecks[challengeKey(c.id)]).map((c) => c.title),
        evaluations: (d.quizzes[COURSE_QUIZ] ?? []).map((a) => ({
          date: a.at,
          score: `${a.score}/${a.total}`,
          questions_ratees: a.wrong.map((id) => QUIZ.find((q) => q.id === id)?.q ?? id),
        })),
        projet: Object.fromEntries(PROJECT.fields.map((f) => [f.label, d.notes[fieldKey(f.id)]?.text || undefined])),
      },
    ],
    programme: SESSIONS.filter((s) => s.blocks.some((b) => blockDone(d, s, b.id)) || last(scoreKey(s.id, "allemand")) || last(scoreKey(s.id, "second"))).map((s) => ({
      seance: s.num,
      blocs_termines: s.blocks.filter((b) => blockDone(d, s, b.id)).map((b) => `${b.subject} : ${b.title}`),
      score_allemand: last(scoreKey(s.id, "allemand")),
      score_seconde_matiere: last(scoreKey(s.id, "second")),
    })),
    semaines: weeks,
    carnet: d.journal,
    livrables: d.deliverables,
    data: d,
  };
}

export function downloadJson(obj: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const ALL_PAGE_URLS = [
  "/",
  "/cours",
  COURSE.href,
  "/wasm/azx_labo.wasm",
  "/programme",
  ...SESSIONS.map((s) => s.href),
  "/formation",
  "/cursus",
  "/carnet",
  "/ressources",
  "/actualites",
  "/parametres",
  ...WEEKS.flatMap((w) => [`/formation/${w.num}`, `/formation/${w.num}/evaluation`]),
  ...LESSONS.map((l) => `/formation/${l.week.num}/${l.day.num}`),
];
