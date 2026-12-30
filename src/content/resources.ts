/** Bibliothèque de ressources (PDF Formation 3 mois p. 26 et Plan fondateur p. 6). Liens à revérifier périodiquement. */
import { LINKS } from "./cours/ordinateur-internet";

export const RESOURCES = [
  {
    group: "Cours « ordinateur et Internet » (pages ouvertes le 30/12/2026)",
    items: LINKS.map((l) => ({ title: `${l.title} (${l.from})`, url: l.url, lang: l.lang as string })),
  },
  {
    group: "Informatique générale et bases",
    items: [
      { title: "Harvard CS50x — introduction à l'informatique", url: "https://cs50.harvard.edu/x/", lang: "en" },
      { title: "Programme officiel CS50x 2026", url: "https://cs50.harvard.edu/x/syllabus/", lang: "en" },
      { title: "Vidéo : Computer & Technology Basics for Absolute Beginners", url: "https://www.youtube.com/watch?v=y2kg3MOk1sY", lang: "en" },
      { title: "GCFGlobal — tutoriels informatique et Internet", url: "https://edu.gcfglobal.org/en/", lang: "en" },
    ],
  },
  {
    group: "Outils de travail",
    items: [
      { title: "Documentation officielle Visual Studio Code", url: "https://code.visualstudio.com/docs", lang: "en" },
      { title: "Tutoriel : démarrer avec VS Code", url: "https://code.visualstudio.com/docs/editing/getting-started/editor-tutorial", lang: "en" },
    ],
  },
  {
    group: "HTML, CSS et JavaScript",
    items: [
      { title: "MDN — apprendre le développement Web", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", lang: "en" },
      { title: "MDN — curriculum pour débutants", url: "https://developer.mozilla.org/en-US/curriculum/", lang: "en" },
      { title: "freeCodeCamp — HTML et CSS pour débutants (vidéo)", url: "https://www.youtube.com/watch?v=a_iQb1lnAEQ", lang: "en" },
      { title: "freeCodeCamp — HTML et CSS approfondi (vidéo)", url: "https://www.youtube.com/watch?v=dX8396ZmSPk", lang: "en" },
      { title: "freeCodeCamp — cours JavaScript débutant", url: "https://www.freecodecamp.org/news/full-javascript-course-for-beginners/", lang: "en" },
      { title: "MDN — guide JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", lang: "en" },
    ],
  },
  {
    group: "Logique, programmation et suite du parcours",
    items: [
      { title: "freeCodeCamp — catalogue de cours gratuits", url: "https://www.freecodecamp.org/learn/", lang: "en" },
      { title: "Documentation Python — tutoriel officiel", url: "https://docs.python.org/3/tutorial/", lang: "en" },
      { title: "Cisco Networking Academy — réseaux et cybersécurité", url: "https://www.netacad.com/", lang: "en" },
      { title: "Microsoft Learn — cloud, données et outils", url: "https://learn.microsoft.com/training/", lang: "en" },
      { title: "Linux Foundation Training", url: "https://training.linuxfoundation.org/", lang: "en" },
    ],
  },
];

export const VIDEO_TIPS = [
  "Privilégie les cours complets et structurés plutôt que les vidéos très courtes qui sautent des étapes.",
  "Vérifie le nom du créateur et la date de mise à jour quand le sujet évolue.",
  "Ne regarde pas une vidéo de plusieurs heures passivement : arrête-la et reproduis les exemples.",
  "Si le contenu est en anglais, active les sous-titres. La traduction automatique peut contenir des erreurs.",
  "Ne télécharge pas de logiciels depuis des sites inconnus ; utilise les sites officiels.",
];
