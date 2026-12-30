import { COURSE, COURSE_QUIZ, EXERCISES, QUIZ, exerciseKey } from "@/content/cours/ordinateur-internet";
import type { AppData } from "./store";

export const HELP = [
  { name: "Guidé", rule: "Explique pas à pas avec un exemple de la vie courante, puis pose-moi une petite question pour vérifier que j'ai compris." },
  { name: "Indices", rule: "Ne donne pas la réponse. Donne un seul indice à la fois et attends mon essai avant de continuer." },
  { name: "Autonome", rule: "Ne donne ni réponse ni indice. Pose-moi seulement des questions qui m'aident à trouver et à défendre ma réponse." },
];

/** L'aide diminue avec la maîtrise : guidé, puis indices, puis autonome. */
export function helpLevel(d: AppData): 0 | 1 | 2 {
  const best = Math.max(0, ...(d.quizzes[COURSE_QUIZ] ?? []).map((a) => a.score / a.total));
  const solved = EXERCISES.filter((e) => d.selfChecks[exerciseKey(e.id)]).length / EXERCISES.length;
  if (best >= 0.75) return 2;
  if (best >= 0.5 || solved >= 0.5) return 1;
  return 0;
}

export function buildPrompt(d: AppData, topic: string, question: string) {
  const last = (d.quizzes[COURSE_QUIZ] ?? []).at(-1);
  const wrong = (last?.wrong ?? []).map((id) => QUIZ.find((q) => q.id === id)?.q).filter(Boolean);
  const solved = EXERCISES.filter((e) => d.selfChecks[exerciseKey(e.id)]).length;
  return [
    `Tu es mon professeur particulier. Je suis débutant et j'étudie le cours « ${COURSE.title} ».`,
    `Sujet : ${topic}.`,
    "",
    "Règles :",
    "- Réponds en français simple, avec des phrases courtes. Explique chaque mot technique.",
    `- ${HELP[helpLevel(d)].rule}`,
    "- Si tu n'es pas sûr d'une information, dis-le et indique comment la vérifier.",
    "",
    `Où j'en suis : ${solved} exercices réussis sur ${EXERCISES.length}${last ? `, dernière évaluation ${last.score} sur ${last.total}` : ", évaluation pas encore passée"}.`,
    ...(wrong.length ? ["Questions que j'ai ratées :", ...wrong.map((w) => `- ${w}`)] : []),
    "",
    `Ma question : ${question.trim() || "Pose-moi une question sur ce sujet pour voir ce que j'ai compris."}`,
  ].join("\n");
}
