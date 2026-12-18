import type { Lesson, Week } from "../types";
import { lessonId } from "../types";
import { s01 } from "./s01";
import { s02, s03, s04, s05 } from "./mois1";
import { s06, s07, s08, s09 } from "./mois2";
import { s10, s11, s12 } from "./mois3";

export const WEEKS: Week[] = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12];

export const MONTHS = [
  { num: 1, title: "Fondations informatiques" },
  { num: 2, title: "Création de pages Web" },
  { num: 3, title: "Premiers programmes JavaScript" },
] as const;

export const LESSONS: Lesson[] = WEEKS.flatMap((week) =>
  week.days.map((day) => ({ id: lessonId(week.num, day.num), week, day })),
);

export function getWeek(num: number) {
  return WEEKS.find((w) => w.num === num);
}

export function getLesson(id: string) {
  return LESSONS.find((l) => l.id === id);
}

export function nextLesson(id: string) {
  const i = LESSONS.findIndex((l) => l.id === id);
  return i >= 0 ? LESSONS[i + 1] : undefined;
}

export function prevLesson(id: string) {
  const i = LESSONS.findIndex((l) => l.id === id);
  return i > 0 ? LESSONS[i - 1] : undefined;
}

/** Projets et livrables des 3 mois (PDF, page 24). */
export const MONTH_PROJECTS = [
  {
    month: 1,
    title: "Dossier informatique personnel",
    items: [
      "Une fiche descriptive de ton ordinateur.",
      "Un schéma entrée-traitement-sortie-stockage.",
      "Un dossier de formation bien organisé.",
      "Un glossaire de 30 termes informatiques.",
      "Un court texte : « Comment fonctionne un ordinateur ? »",
    ],
  },
  {
    month: 2,
    title: "Site Web statique",
    items: [
      "Une page HTML avec structure claire, titres, paragraphes, liens, images et sections.",
      "Une feuille CSS séparée pour les couleurs, polices, espacements et mise en page.",
      "Une version lisible sur téléphone et ordinateur.",
      "Un formulaire de démonstration avec labels, sans collecte réelle de données personnelles.",
    ],
  },
  {
    month: 3,
    title: "Mini-site interactif « AZX Learning Tracker »",
    items: [
      "Afficher le titre et une courte description.",
      "Présenter 5 à 8 tâches de formation.",
      "Permettre de cocher/décocher une tâche.",
      "Afficher le nombre de tâches terminées.",
      "Afficher un message lorsque toutes les tâches sont terminées.",
      "Adapter l'affichage au téléphone et au PC.",
    ],
  },
];

export function deliverableId(month: number, i: number) {
  return `m${month}-l${i + 1}`;
}
