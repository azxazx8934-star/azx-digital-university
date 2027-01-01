/** Programme unique de 72 séances de 3 h (12 semaines de 6 jours). */

export interface Question {
  q: string;
  /** Réponses acceptées, la première est celle qu'on affiche. */
  a: string[];
}

/** Leçon d'allemand : 45 minutes. */
export interface GermanLesson {
  title: string;
  goal: string;
  words: { de: string; fr: string }[];
  rule: string;
  questions: Question[];
  speak: string;
}

/** Sixième jour : test sur les mots de la semaine, puis mission. */
export interface GermanReview {
  title: string;
  mission: string;
}

/** Deuxième matière du jour : 35 minutes. */
export interface Extra {
  dept: "mat" | "ang" | "sec" | "ia" | "phi" | "ent";
  title: string;
  goal: string;
  course: string;
  questions: Question[];
  todo: string[];
}

/** Ce que la séance principale doit produire. */
export interface MainGoal {
  goal: string;
  /** Défi concret qui occupe la fin du bloc. Absent en semaine 1 : le cours interactif prend sa place. */
  challenge?: string;
}

/** « question => réponse || autre réponse », une par ligne. */
export function questions(text: string): Question[] {
  return lines(text).map((l) => {
    const i = l.lastIndexOf("=>");
    return { q: l.slice(0, i).trim(), a: l.slice(i + 2).split("||").map((x) => x.trim()) };
  });
}

export function lines(text: string) {
  return text.split("\n").map((l) => l.trim()).filter(Boolean);
}
