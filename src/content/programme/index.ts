import { STEPS } from "../cours/ordinateur-internet";
import { MONTHS, WEEKS } from "../formation";
import { lessonId, type Day, type Week } from "../types";
import { GERMAN } from "./allemand";
import { EXTRAS } from "./complements";
import { SEANCES } from "./seances";
import type { Extra, GermanLesson, GermanReview, MainGoal } from "./types";

export type BlockId = "allemand" | "principal" | "second" | "bilan";

export interface Task {
  min: number;
  text: string;
  href?: string;
  link?: string;
}

export interface Block {
  id: BlockId;
  subject: string;
  title: string;
  minutes: number;
  tasks: Task[];
  /** Le critère qui dit que le bloc est fini. */
  done: string;
}

export interface Session {
  id: string;
  num: number;
  week: Week;
  day: Day;
  href: string;
  lessonHref: string;
  main: MainGoal;
  german?: GermanLesson;
  review?: GermanReview & { words: GermanLesson["words"] };
  extra: Extra;
  /** Étapes du cours interactif à faire ce jour-là (semaine 1). */
  steps: number[];
  blocks: Block[];
}

/** Trois heures : 45 min d'allemand, 90 min de séance principale, 35 min de seconde matière, 10 min de bilan. */
export const DAY_PLAN: { id: BlockId; minutes: number }[] = [
  { id: "allemand", minutes: 45 },
  { id: "principal", minutes: 90 },
  { id: "second", minutes: 35 },
  { id: "bilan", minutes: 10 },
];

export const SUBJECTS: Record<Extra["dept"], string> = {
  mat: "Maths",
  ang: "Anglais",
  sec: "Cybersécurité",
  ia: "Intelligence artificielle",
  phi: "Pensée critique",
  ent: "Entreprise",
};

/** Le cours interactif occupe la semaine 1, ses neuf étapes dans l'ordre. */
const PILOT: number[][] = [[1, 2], [3, 4], [5], [6], [7, 8], [9]];

const COURSE_HREF = "/cours/ordinateur-internet";

function germanBlock(w: number, d: number): Block {
  const unit = GERMAN[w - 1];
  const lesson = unit.lessons[d - 1];
  if (!lesson)
    return {
      id: "allemand",
      subject: "Allemand",
      title: `Révision : ${unit.review.title.toLowerCase()}`,
      minutes: 45,
      tasks: [
        { min: 10, text: "Relis à voix haute les mots de la semaine, en cachant le français." },
        { min: 10, text: "Passe le test de douze mots." },
        { min: 25, text: "Fais la mission de la semaine." },
      ],
      done: "tu as 10 mots sur 12 au test, et ta mission est enregistrée ou écrite.",
    };
  return {
    id: "allemand",
    subject: "Allemand",
    title: lesson.title,
    minutes: 45,
    tasks: [
      { min: 5, text: w === 1 && d === 1 ? "Crée le dossier COURS/ALLEMAND et prends ton cahier d'allemand." : "Récite les mots d'hier, puis vérifie-les." },
      { min: 10, text: "Écoute chaque mot nouveau, répète-le trois fois et copie-le avec son article." },
      { min: 10, text: "Lis la règle et recopie un exemple à toi." },
      { min: 10, text: "Réponds aux cinq questions sans regarder la règle." },
      { min: 10, text: "Parle à voix haute : fais l'exercice oral." },
    ],
    done: "tu as 4 réponses justes sur 5, et parlé à voix haute.",
  };
}

/** « Écrire une boucle. » devient « tu peux écrire une boucle. » Les objectifs commencent tous par un verbe. */
const able = (goal: string) => `tu peux ${goal.charAt(0).toLowerCase()}${goal.slice(1)}`;

function mainBlock(week: Week, day: Day, main: MainGoal, steps: number[], lessonHref: string): Block {
  const last = day.num === 6;
  const tasks: Task[] = [];
  const quiz = { href: `/formation/${week.num}/evaluation`, link: "Ouvrir le quiz" };
  if (steps.length) {
    const picked = STEPS.filter((s) => steps.includes(s.num));
    const pilot = picked.reduce((a, s) => a + s.minutes, 0);
    tasks.push({
      min: 90 - pilot,
      text: last ? "Passe le quiz de la semaine, sans regarder tes notes." : `Lis la leçon « ${day.title} » et fais son exercice.`,
      ...(last ? quiz : { href: lessonHref, link: "Ouvrir la leçon" }),
    });
    for (const s of picked) tasks.push({ min: s.minutes, text: `Cours interactif, étape ${s.num} : ${s.title.toLowerCase()}.`, href: `${COURSE_HREF}#etape-${s.num}`, link: `Ouvrir l'étape ${s.num}` });
  } else {
    tasks.push({ min: 15, text: `Lis la leçon « ${day.title} ». Note les mots nouveaux.`, href: lessonHref, link: "Ouvrir la leçon" });
    if (last) {
      tasks.push({ min: 25, text: "Fais le travail pratique de la leçon." });
      tasks.push({ min: 15, text: "Passe le quiz de la semaine, sans regarder tes notes.", ...quiz });
    } else {
      tasks.push({ min: 10, text: "Ferme la leçon et redis les points à retenir avec tes mots." });
      tasks.push({ min: 30, text: `Fais l'exercice « ${day.exercises[0].title} » avant d'ouvrir la correction.` });
    }
    tasks.push({ min: 35, text: `Défi. ${main.challenge}` });
  }
  return {
    id: "principal",
    subject: week.num <= 4 ? "Informatique" : week.num === 5 ? "Algorithmique" : week.num <= 9 ? "Création web" : "JavaScript",
    title: day.title,
    minutes: 90,
    tasks,
    done: able(main.goal),
  };
}

function extraBlock(extra: Extra): Block {
  return {
    id: "second",
    subject: SUBJECTS[extra.dept],
    title: extra.title,
    minutes: 35,
    tasks:
      extra.questions.length >= 8
        ? [
            { min: 5, text: "Lis la consigne et prends une feuille de brouillon." },
            { min: 20, text: "Fais le test, seul et sans calculatrice." },
            { min: 10, text: "Relis tes erreurs, puis suis la liste ci-dessous." },
          ]
        : [
            { min: 10, text: "Lis l'explication et recopie l'exemple dans ton cahier." },
            { min: 10, text: "Réponds aux questions." },
            { min: 15, text: "Passe à l'action avec la liste ci-dessous." },
          ],
    done: able(extra.goal),
  };
}

const wrapUp: Block = {
  id: "bilan",
  subject: "Bilan",
  title: "Trois lignes dans ton carnet",
  minutes: 10,
  tasks: [
    { min: 5, text: "Écris ce que tu as compris, ce qui reste difficile et ce que tu as produit.", href: "/carnet", link: "Ouvrir le carnet" },
    { min: 5, text: "Regarde le titre de la séance suivante et prépare ton matériel." },
  ],
  done: "trois lignes sont écrites, même après une mauvaise journée.",
};

export const SESSIONS: Session[] = WEEKS.flatMap((week, w) =>
  week.days.map((day, i): Session => {
    const main = SEANCES[w][i];
    const extra = EXTRAS[w][i];
    const unit = GERMAN[w];
    const steps = week.num === 1 ? PILOT[i] : [];
    const lessonHref = `/formation/${week.num}/${day.num}`;
    return {
      id: lessonId(week.num, day.num),
      num: w * 6 + i + 1,
      week,
      day,
      href: `/programme/${week.num}/${day.num}`,
      lessonHref,
      main,
      german: unit.lessons[i],
      review: unit.lessons[i] ? undefined : { ...unit.review, words: unit.lessons.flatMap((l) => l.words) },
      extra,
      steps,
      blocks: [germanBlock(week.num, day.num), mainBlock(week, day, main, steps, lessonHref), extraBlock(extra), wrapUp],
    };
  }),
);

export function getSession(week: number, day: number) {
  return SESSIONS.find((s) => s.week.num === week && s.day.num === day);
}

export const germanTheme = (week: number) => GERMAN[week - 1].theme;
export { MONTHS };

/** Trouvés le 01/01/2027. Pages du Goethe-Institut ouvertes ; celle de la Deutsche Welle est bloquée depuis l'environnement de travail, son adresse vient du portail officiel make-it-in-germany.com. */
export const GERMAN_LINKS = [
  { title: "Nicos Weg (Deutsche Welle)", url: "https://learngerman.dw.com/de/deutsch-lernen/s-9095", why: "Cours vidéo gratuit : 76 épisodes courts pour le A1, proposé aussi en français. Regarde un épisode par séance, en plus de ta leçon." },
  { title: "Mein Weg nach Deutschland (Goethe-Institut)", url: "https://www.goethe.de/prj/mwd/fr/startseite.html", why: "Site en français : exercices gratuits et informations sur le travail et la vie en Allemagne." },
  { title: "L'examen A1 du Goethe-Institut", url: "https://www.goethe.de/ins/bf/fr/spr/prf/gzsd1/inf.html", why: "Le contenu et la durée de chaque épreuve." },
];

/** Repères du Goethe-Institut, en unités de 45 minutes (une par séance du programme). */
export const GERMAN_LEVELS = [
  { level: "A1", min: 80, max: 200 },
  { level: "B1", min: 350, max: 650 },
];
