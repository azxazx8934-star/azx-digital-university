/** Types du contenu pédagogique. Le contenu est versionné dans le dépôt (dossier src/content). */

export interface Video {
  title: string;
  url: string;
  lang?: "fr" | "en";
}

export interface Section {
  title: string;
  /** Texte au format Markdown simple : paragraphes, **gras**, `code`, listes "- ", blocs ``` */
  body: string;
}

export interface Exercise {
  title: string;
  steps: string[];
  /** Correction ou exemple de réponse, affiché sur demande. */
  correction?: string;
}

export interface Day {
  num: number; // 1 à 6
  title: string;
  /** Résumé du programme jour par jour, repris du PDF Formation 3 mois. */
  plan: string;
  sections: Section[];
  keyPoints: string[];
  exercises: Exercise[];
  videos?: Video[];
}

export interface Question {
  id: string;
  q: string;
  choices: string[];
  answer: number;
  explain: string;
}

export interface OpenQuestion {
  q: string;
  answer: string;
}

export interface Week {
  num: number;
  code: string;
  title: string;
  month: 1 | 2 | 3;
  notions: string;
  deliverable: string;
  /**
   * "pdf" : texte repris du cours complet fourni dans le PDF.
   * "a-verifier" : rédigé par Claude à partir du programme du PDF, à relire avant de le considérer comme validé.
   */
  source: "pdf" | "a-verifier";
  days: Day[];
  quiz: Question[];
  openQuestions?: OpenQuestion[];
  selfCheck?: string[];
}

export interface Lesson {
  id: string; // ex. s01-j3
  week: Week;
  day: Day;
}

export function lessonId(week: number, day: number) {
  return `s${String(week).padStart(2, "0")}-j${day}`;
}

export function quizId(week: number) {
  return `s${String(week).padStart(2, "0")}-quiz`;
}
