/** Types d'un cours interactif (modèle en 9 étapes). */

export type Skill = "ordinateur" | "octets" | "programme" | "reseau" | "web";

export interface Choice {
  text: string;
  /** Retour personnalisé : pourquoi ce choix est juste, ou d'où vient l'erreur. */
  why: string;
}

export interface QuizItem {
  id: string;
  skill: Skill;
  q: string;
  choices: Choice[];
  answer: number;
}

interface ExerciseBase {
  id: string;
  level: 1 | 2 | 3 | 4;
  title: string;
  q: string;
  /** Indices : de moins en moins nombreux quand le niveau monte. */
  hints: string[];
  solution: string;
}

export type CourseExercise = ExerciseBase &
  (
    | { kind: "choix"; choices: Choice[]; answer: number }
    | { kind: "nombre"; answer: number; unit?: string; mistakes: Record<string, string> }
    | { kind: "ordre"; items: string[] } // dans le bon ordre ; l'écran les mélange
  );

export interface CourseSection {
  id: string;
  part: "L'ordinateur" | "Internet";
  title: string;
  body: string;
  remember: string;
}

export interface CourseLink {
  title: string;
  from: string;
  url: string;
  lang: "fr" | "en";
  kind: "vidéo" | "lecture";
  why: string;
}

export interface LabChallenge {
  id: string;
  title: string;
  goal: string;
  start: string;
  expected: number[];
  /** Instructions qui doivent avoir été réellement exécutées. */
  mustUse: string[];
  success: string;
}

export interface ProjectField {
  id: string;
  label: string;
  help: string;
  long?: boolean;
}
