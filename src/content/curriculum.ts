/**
 * Structure du parcours de 3 ans, reprise du plan d'Azx du 30/12/2026 (8 départements, années Construire, Maîtriser, Innover).
 * Le détail mois par mois du premier plan reste dans l'historique Git (version du 18/12/2026).
 * Précisé le 01/01/2027 : mois, heures, compétences et preuve de chaque module. Cloud et systèmes distribués comptent dans « Automatisation et systèmes »
 * pour que les heures respectent les parts. Les séances détaillées existent pour les mois 1 à 3 (src/content/programme).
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
  { id: "dev", num: "01", name: "Génie logiciel et programmation", share: 25, content: "Algorithmes, Web, mobile, bases de données.", color: "bg-blue-700" },
  { id: "ia", num: "02", name: "Intelligence artificielle et Machine Learning", share: 20, content: "Réseaux de neurones, agents, modèles de langage.", color: "bg-amber-700" },
  { id: "mat", num: "03", name: "Mathématiques et logique", share: 15, content: "Logique, algèbre linéaire, probabilités, statistiques.", color: "bg-sky-700" },
  { id: "ent", num: "04", name: "Entrepreneuriat et stratégie", share: 12, content: "Clients, produits numériques, SaaS, management.", color: "bg-teal-700" },
  { id: "aut", num: "05", name: "Automatisation et systèmes", share: 10, content: "Ordinateurs, automatisation, cloud, systèmes distribués.", color: "bg-green-700" },
  { id: "sec", num: "06", name: "Cybersécurité défensive", share: 7, content: "Mots de passe, arnaques, sauvegardes, protection.", color: "bg-red-700" },
  { id: "ang", num: "07", name: "Anglais professionnel", share: 7, content: "Lire la documentation, écrire et parler à un client.", color: "bg-orange-700" },
  { id: "phi", num: "08", name: "Philosophie et pensée critique", share: 4, content: "Raisonner, vérifier, argumenter.", color: "bg-stone-600" },
];

export interface CurriculumModule {
  code: string;
  title: string;
  dept: string;
  /** Mois du parcours, de 1 à 36. */
  months: [number, number];
  /** Heures prévues. Par département, le total sur 3 ans respecte sa part (voir tests/programme.test.ts). */
  hours: number;
  /** Ce qu'Azx saura faire, vérifiable. */
  skills: string[];
  /** Ce qu'il rend pour prouver que le module est acquis. */
  proof: string;
  /** Cours déjà disponible. */
  href?: string;
}

/** 6 jours de 3 h par semaine, 48 semaines par an. L'allemand prend 45 min par jour, le reste se partage entre les départements. */
export const HOURS = { perYear: 864, german: 216, departments: 648 };

/** L'allemand, ajouté le 01/01/2027 pour le projet d'Azx. Durées fixées d'après les repères du Goethe-Institut (A1 : 80 à 200 unités de 45 min, B1 : 350 à 650). */
export const GERMAN_YEARS: Record<1 | 2 | 3, { goal: string; proof: string }> = {
  1: { goal: "Atteindre le A1, puis avancer vers le A2 : se présenter, travailler, raconter au passé, lire une offre.", proof: "Un examen blanc A1 réussi, puis un CV et une lettre en allemand." },
  2: { goal: "Atteindre le A2, puis viser le B1 : tenir une conversation, écrire un e-mail, comprendre une réunion simple.", proof: "Un examen blanc B1 et un entretien d'embauche joué en allemand." },
  3: { goal: "Consolider le B1 et apprendre la langue de ton métier. Si le B1 est déjà acquis, ce temps va à l'informatique.", proof: "Un certificat B1 passé dans un centre agréé." },
};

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
      {
        code: "A1-1", title: "Architecture des ordinateurs et Internet", dept: "aut", months: [1, 1], hours: 30, href: "/cours/ordinateur-internet",
        skills: ["Nommer les pièces d'un ordinateur et le rôle de chacune", "Raconter le trajet d'une page web jusqu'à l'écran", "Mesurer une connexion et réparer une panne simple"],
        proof: "Ta fiche PC et une explication enregistrée de deux minutes",
      },
      {
        code: "A1-2", title: "Algorithmique et structures de données", dept: "dev", months: [2, 6], hours: 80,
        skills: ["Écrire un algorithme avec conditions et boucles", "Choisir entre liste, dictionnaire, pile et file", "Trier, chercher et estimer la vitesse d'une solution"],
        proof: "40 exercices résolus sans IA et un test en temps limité",
      },
      {
        code: "A1-3", title: "HTML, CSS, JavaScript, Python", dept: "dev", months: [2, 7], hours: 150,
        skills: ["Construire un site lisible sur téléphone et PC", "Rendre une page interactive en JavaScript", "Écrire un script Python qui traite un fichier"],
        proof: "Un site de commerce, un suivi de tâches et trois scripts Python",
      },
      {
        code: "A1-4", title: "Bases de données et API", dept: "dev", months: [7, 9], hours: 80,
        skills: ["Dessiner les tables d'une application", "Écrire des requêtes SQL avec jointures", "Créer une API et la protéger par une connexion"],
        proof: "Un carnet de dettes pour boutiquier, avec vraie base de données",
      },
      {
        code: "A1-5", title: "Automatisation avec l'IA", dept: "aut", months: [8, 10], hours: 70,
        skills: ["Relier un formulaire, un tableur et une messagerie", "Ajouter une IA à une étape et contrôler ses réponses", "Prévoir ce qui se passe quand une étape échoue"],
        proof: "Une automatisation utilisée par une vraie personne pendant deux semaines",
      },
      {
        code: "A1-6", title: "Prospection et acquisition de clients", dept: "ent", months: [3, 12], hours: 50,
        skills: ["Trouver et contacter cinq commerces par semaine", "Mener un rendez-vous et envoyer un devis", "Suivre tes relances dans un tableau"],
        proof: "60 contacts notés et un premier devis accepté, ou l'analyse des refus",
      },
      {
        code: "A1-7", title: "Création de produits numériques", dept: "ent", months: [9, 12], hours: 50,
        skills: ["Tester une idée avant de la construire", "Créer un produit téléchargeable et sa page de vente", "Lire tes ventes et décider de continuer ou d'arrêter"],
        proof: "Un produit en vente et le bilan chiffré de 30 jours",
      },
      {
        code: "A1-8", title: "Maths de base et logique", dept: "mat", months: [1, 12], hours: 60,
        skills: ["Calculer fractions, pourcentages et unités sans erreur", "Résoudre une équation et mettre un problème en équation", "Lire une fonction, une moyenne et une probabilité"],
        proof: "Le test d'arrivée à 7 sur 10, sans calculatrice",
      },
      {
        code: "A1-9", title: "Cybersécurité du quotidien", dept: "sec", months: [1, 12], hours: 28,
        skills: ["Protéger tes comptes et reconnaître une arnaque", "Sauvegarder et restaurer tes données", "Éviter les failles courantes d'un premier site"],
        proof: "Un audit de tes propres comptes et de ton premier site",
      },
      {
        code: "A1-10", title: "Anglais : lire et écrire", dept: "ang", months: [1, 12], hours: 30,
        skills: ["Comprendre une erreur et une documentation courte", "Écrire un e-mail et un profil professionnel", "Te présenter et présenter un projet"],
        proof: "Ton projet présenté en deux minutes, en anglais",
      },
      {
        code: "A1-11", title: "Esprit critique", dept: "phi", months: [1, 12], hours: 20,
        skills: ["Vérifier une réponse d'IA à la source", "Distinguer argument et opinion", "Reconnaître tes propres biais avant de décider"],
        proof: "Dix affirmations vérifiées, avec leurs sources",
      },
    ],
  },
  {
    num: 2,
    title: "Maîtriser",
    goal: "Passer des petits projets à un vrai produit.",
    outcome: "Construire et exploiter un produit technologique complet.",
    modules: [
      {
        code: "A2-1", title: "Architecture logicielle avancée", dept: "dev", months: [13, 15], hours: 76,
        skills: ["Découper une application en parties indépendantes", "Écrire des tests automatiques", "Relire et améliorer un code existant"],
        proof: "Ton meilleur projet de l'année 1, réorganisé et testé",
      },
      {
        code: "A2-2", title: "Développement web et mobile", dept: "dev", months: [13, 17], hours: 100,
        skills: ["Créer une application avec React et TypeScript", "Publier une application sur un téléphone", "Faire marcher une application hors ligne"],
        proof: "Une application mobile installée par cinq personnes",
      },
      {
        code: "A2-3", title: "Cloud et déploiement", dept: "aut", months: [16, 18], hours: 50,
        skills: ["Mettre une application en ligne sur un serveur", "Automatiser la mise en ligne", "Surveiller, sauvegarder et restaurer"],
        proof: "Un service en ligne, avec une restauration réussie devant témoin",
      },
      {
        code: "A2-4", title: "Algèbre linéaire, probabilités et statistiques", dept: "mat", months: [13, 20], hours: 104,
        skills: ["Calculer avec des vecteurs et des matrices", "Utiliser probabilités et lois courantes", "Tester une hypothèse sur de vraies données"],
        proof: "Une étude de données de cinq pages, avec ses limites",
      },
      {
        code: "A2-5", title: "Machine Learning et réseaux de neurones", dept: "ia", months: [18, 21], hours: 80,
        skills: ["Préparer des données et entraîner un modèle", "Mesurer un modèle sans te tromper toi-même", "Programmer un petit réseau de neurones à la main"],
        proof: "Un modèle qui bat une règle simple, avec la preuve",
      },
      {
        code: "A2-6", title: "Agents IA", dept: "ia", months: [20, 23], hours: 60,
        skills: ["Donner des outils à un agent et limiter ses droits", "Évaluer un agent sur 50 cas réels", "Calculer le coût de chaque tâche"],
        proof: "Un agent qui fait une tâche de ton entreprise, avec son score",
      },
      {
        code: "A2-7", title: "Création et commercialisation d'un SaaS", dept: "ent", months: [18, 24], hours: 60,
        skills: ["Choisir un problème payé par plusieurs clients", "Gérer comptes, abonnements et assistance", "Suivre revenus, coûts et départs"],
        proof: "Un service en ligne avec un premier client qui paie, ou la décision écrite d'arrêter",
      },
      {
        code: "A2-8", title: "Sécurité des applications", dept: "sec", months: [13, 24], hours: 48,
        skills: ["Protéger connexions, mots de passe et API", "Tester tes propres applications, avec autorisation", "Réagir à un incident avec un plan"],
        proof: "Un rapport de sécurité sur ton service, failles corrigées",
      },
      {
        code: "A2-9", title: "Anglais : travailler avec un client", dept: "ang", months: [13, 24], hours: 46,
        skills: ["Tenir un appel de 15 minutes", "Négocier un délai et un prix par écrit", "Suivre un cours technique sans sous-titres"],
        proof: "Un appel enregistré avec un anglophone",
      },
      {
        code: "A2-10", title: "Éthique et logique de l'argument", dept: "phi", months: [13, 24], hours: 24,
        skills: ["Analyser les effets d'un produit sur ses utilisateurs", "Construire et réfuter une argumentation", "Expliquer une décision difficile"],
        proof: "Une page sur les risques de ton service et tes choix",
      },
    ],
  },
  {
    num: 3,
    title: "Innover",
    goal: "Se spécialiser et mener un projet innovant.",
    outcome: "Développer une spécialisation technique solide et conduire un projet innovant de bout en bout.",
    modules: [
      {
        code: "A3-1", title: "Deep Learning", dept: "ia", months: [25, 28], hours: 90,
        skills: ["Entraîner un réseau profond sur des images et du texte", "Corriger un entraînement qui échoue", "Adapter un modèle existant à tes données"],
        proof: "Un modèle adapté à un besoin local, avec ses résultats",
      },
      {
        code: "A3-2", title: "Architecture des modèles de langage", dept: "ia", months: [27, 31], hours: 99,
        skills: ["Expliquer l'attention et le transformeur au tableau", "Programmer un petit modèle de langage", "Comparer recherche documentaire et réentraînement"],
        proof: "Un mini-modèle de langage écrit et entraîné par toi",
      },
      {
        code: "A3-3", title: "Intelligence artificielle multimodale", dept: "ia", months: [30, 33], hours: 60,
        skills: ["Combiner texte, image et son", "Construire un assistant qui lit une photo de document", "Mesurer les erreurs selon la langue et la qualité"],
        proof: "Un outil multimodal testé sur 100 documents réels",
      },
      {
        code: "A3-4", title: "Systèmes distribués", dept: "aut", months: [28, 31], hours: 44,
        skills: ["Répartir une charge entre plusieurs serveurs", "Gérer les pannes et les messages perdus", "Choisir entre rapidité et exactitude des données"],
        proof: "Une panne provoquée exprès, sans perte de données",
      },
      {
        code: "A3-5", title: "Recherche et expérimentation scientifique", dept: "mat", months: [25, 34], hours: 128,
        skills: ["Lire un article scientifique et le résumer", "Refaire une expérience publiée", "Écrire un rapport que d'autres peuvent vérifier"],
        proof: "Une reproduction publiée avec le code et les écarts",
      },
      {
        code: "A3-6", title: "Management et stratégie internationale", dept: "ent", months: [26, 31], hours: 30,
        skills: ["Organiser le travail d'une petite équipe", "Comparer deux pays pour t'y installer", "Négocier un contrat avec un client étranger"],
        proof: "Un dossier d'installation chiffré pour le Maroc ou l'Allemagne",
      },
      {
        code: "A3-7", title: "Développement d'une entreprise technologique", dept: "ent", months: [28, 36], hours: 43,
        skills: ["Écrire un plan financier sur 24 mois", "Recruter ou sous-traiter une première mission", "Présenter l'entreprise en cinq minutes"],
        proof: "Ton projet final présenté devant un public réel",
      },
      {
        code: "A3-8", title: "Sécurité des systèmes et de l'IA", dept: "sec", months: [25, 36], hours: 60,
        skills: ["Protéger un agent contre les instructions piégées", "Gérer accès, journaux et sauvegardes d'une entreprise", "Préparer un audit"],
        proof: "Le plan de sécurité de ton entreprise, testé",
      },
      {
        code: "A3-9", title: "Anglais : publier et convaincre", dept: "ang", months: [25, 36], hours: 60,
        skills: ["Écrire un article technique", "Présenter devant un public et répondre", "Lire un contrat"],
        proof: "Un article publié et une présentation de dix minutes",
      },
      {
        code: "A3-10", title: "Philosophie des sciences", dept: "phi", months: [25, 36], hours: 34,
        skills: ["Dire ce qui rend une théorie vérifiable", "Repérer les limites d'une étude", "Défendre une position nuancée sur l'IA"],
        proof: "Un essai de cinq pages relu par deux personnes",
      },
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
