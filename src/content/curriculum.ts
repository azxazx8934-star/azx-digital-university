/**
 * Structure du parcours de 3 ans, reprise du plan d'Azx du 30/12/2026 (8 départements, années Construire, Maîtriser, Innover).
 * Le détail mois par mois du premier plan reste dans l'historique Git (version du 18/12/2026).
 * Les leçons détaillées seront ajoutées module par module.
 */

export interface Department {
  id: string;
  num: string;
  name: string;
  /** Part de la formation, en %. */
  share: number;
  content: string;
  color: string; // classe Tailwind
}

export const DEPARTMENTS: Department[] = [
  { id: "dev", num: "01", name: "Génie logiciel et programmation", share: 25, content: "Algorithmes, Web, mobile, bases de données, cloud.", color: "bg-violet-500" },
  { id: "ia", num: "02", name: "Intelligence artificielle et Machine Learning", share: 20, content: "Réseaux de neurones, agents, modèles de langage.", color: "bg-amber-500" },
  { id: "mat", num: "03", name: "Mathématiques et logique", share: 15, content: "Logique, algèbre linéaire, probabilités, statistiques.", color: "bg-sky-500" },
  { id: "ent", num: "04", name: "Entrepreneuriat et stratégie", share: 12, content: "Clients, produits numériques, SaaS, management.", color: "bg-teal-500" },
  { id: "aut", num: "05", name: "Automatisation et systèmes", share: 10, content: "Ordinateurs, réseaux, automatisation avec l'IA.", color: "bg-emerald-500" },
  { id: "sec", num: "06", name: "Cybersécurité défensive", share: 7, content: "Mots de passe, arnaques, sauvegardes, protection.", color: "bg-rose-500" },
  { id: "ang", num: "07", name: "Anglais professionnel", share: 7, content: "Lire la documentation, écrire et parler à un client.", color: "bg-indigo-500" },
  { id: "phi", num: "08", name: "Philosophie et pensée critique", share: 4, content: "Raisonner, vérifier, argumenter.", color: "bg-fuchsia-500" },
];

export interface CurriculumModule {
  code: string;
  title: string;
  dept: string;
  /** Cours déjà disponible. */
  href?: string;
}

export interface Year {
  num: 1 | 2 | 3;
  title: string;
  goal: string;
  outcome: string;
  modules: CurriculumModule[];
}

export const YEARS: Year[] = [
  {
    num: 1,
    title: "Construire",
    goal: "Acquérir les bases et réaliser des projets simples.",
    outcome: "Devenir autonome sur des projets simples et chercher ses premiers revenus dès le sixième mois, sans garantie de résultat.",
    modules: [
      { code: "A1-1", title: "Architecture des ordinateurs et Internet", dept: "aut", href: "/cours/ordinateur-internet" },
      { code: "A1-2", title: "Algorithmique et structures de données", dept: "dev" },
      { code: "A1-3", title: "HTML, CSS, JavaScript, Python", dept: "dev" },
      { code: "A1-4", title: "Bases de données et API", dept: "dev" },
      { code: "A1-5", title: "Automatisation avec l'IA", dept: "aut" },
      { code: "A1-6", title: "Prospection et acquisition de clients", dept: "ent" },
      { code: "A1-7", title: "Création de produits numériques", dept: "ent" },
    ],
  },
  {
    num: 2,
    title: "Maîtriser",
    goal: "Passer des petits projets à un vrai produit.",
    outcome: "Construire et exploiter un produit technologique complet.",
    modules: [
      { code: "A2-1", title: "Architecture logicielle avancée", dept: "dev" },
      { code: "A2-2", title: "Développement web et mobile", dept: "dev" },
      { code: "A2-3", title: "Cloud et déploiement", dept: "dev" },
      { code: "A2-4", title: "Algèbre linéaire, probabilités et statistiques", dept: "mat" },
      { code: "A2-5", title: "Machine Learning et réseaux de neurones", dept: "ia" },
      { code: "A2-6", title: "Agents IA", dept: "ia" },
      { code: "A2-7", title: "Création et commercialisation d'un SaaS", dept: "ent" },
    ],
  },
  {
    num: 3,
    title: "Innover",
    goal: "Se spécialiser et mener un projet innovant.",
    outcome: "Développer une spécialisation technique solide et conduire un projet innovant de bout en bout.",
    modules: [
      { code: "A3-1", title: "Deep Learning", dept: "ia" },
      { code: "A3-2", title: "Architecture des modèles de langage", dept: "ia" },
      { code: "A3-3", title: "Intelligence artificielle multimodale", dept: "ia" },
      { code: "A3-4", title: "Systèmes distribués", dept: "dev" },
      { code: "A3-5", title: "Recherche et expérimentation scientifique", dept: "mat" },
      { code: "A3-6", title: "Management et stratégie internationale", dept: "ent" },
      { code: "A3-7", title: "Développement d'une entreprise technologique", dept: "ent" },
    ],
  },
];

/** Les neuf étapes de chaque cours, demandées par Azx. */
export const METHOD_STEPS = [
  "Introduction animée",
  "Explication progressive",
  "Illustrations interactives",
  "Démonstration pratique",
  "Exercices progressifs",
  "Laboratoire",
  "Professeur IA",
  "Évaluation corrigée",
  "Projet concret",
];
