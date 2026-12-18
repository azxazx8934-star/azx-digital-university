/**
 * Structure du parcours de 3 ans, reprise du « Plan fondateur V1 » (décembre 2026).
 * Les leçons détaillées seront ajoutées module par module.
 */

export interface Department {
  id: string;
  num: string;
  name: string;
  content: string;
  color: string; // classe Tailwind
}

export const DEPARTMENTS: Department[] = [
  { id: "inf", num: "01", name: "Informatique fondamentale", content: "Ordinateurs, systèmes, outils et culture numérique.", color: "bg-sky-500" },
  { id: "dev", num: "02", name: "Programmation", content: "Algorithmique, Python, HTML, CSS, JavaScript et SQL.", color: "bg-violet-500" },
  { id: "sys", num: "03", name: "Systèmes, réseaux & cloud", content: "Linux, Windows Server, réseaux, virtualisation et cloud.", color: "bg-emerald-500" },
  { id: "ia", num: "04", name: "IA & automatisation", content: "API, workflows, IA générative et intégration de services.", color: "bg-amber-500" },
  { id: "sec", num: "05", name: "Cybersécurité", content: "Protection, surveillance, gestion des risques et incidents.", color: "bg-rose-500" },
  { id: "dat", num: "06", name: "Data & entrepreneuriat", content: "Analyse, tableaux de bord, projets et création d'activité.", color: "bg-teal-500" },
];

export interface CurriculumModule {
  code: string;
  title: string;
  notions: string;
  dept: string;
}

export interface Period {
  label: string;
  modules: CurriculumModule[];
  project: string;
}

export interface Year {
  num: 1 | 2 | 3;
  title: string;
  goal: string;
  outcome: string;
  periods: Period[];
}

export const YEARS: Year[] = [
  {
    num: 1,
    title: "Fondations techniques",
    goal: "Comprendre le fonctionnement d'un ordinateur, acquérir les bases de la programmation et découvrir les réseaux.",
    outcome:
      "Être capable d'utiliser son environnement informatique, comprendre les bases des systèmes et réseaux, programmer de petits scripts et réaliser un premier site web. La priorité est la compréhension, pas la vitesse.",
    periods: [
      {
        label: "Mois 1–3",
        project: "Identifier les composants d'un ordinateur et expliquer leur rôle.",
        modules: [
          { code: "INF101", title: "Culture informatique", notions: "Matériel, logiciels, données, fichiers.", dept: "inf" },
          { code: "INF102", title: "Architecture", notions: "Processeur, mémoire, stockage, périphériques.", dept: "inf" },
          { code: "INF103", title: "Systèmes", notions: "Rôle d'un système d'exploitation.", dept: "inf" },
        ],
      },
      {
        label: "Mois 4–6",
        project: "Installer un environnement de travail et réaliser des tâches simples en terminal.",
        modules: [
          { code: "INF104", title: "Windows & Linux", notions: "Interface, fichiers, comptes, terminal.", dept: "inf" },
          { code: "INF105", title: "Internet", notions: "Web, navigateur, serveur, DNS.", dept: "inf" },
          { code: "INF106", title: "Logique", notions: "Algorithmes, variables, conditions.", dept: "dev" },
        ],
      },
      {
        label: "Mois 7–9",
        project: "Créer un site web simple et adapté au téléphone.",
        modules: [
          { code: "DEV201", title: "HTML", notions: "Structure d'une page.", dept: "dev" },
          { code: "DEV202", title: "CSS", notions: "Styles et mise en page.", dept: "dev" },
          { code: "DEV203", title: "JavaScript", notions: "Variables, fonctions, interactions.", dept: "dev" },
        ],
      },
      {
        label: "Mois 10–12",
        project: "Créer un petit programme et représenter un réseau local de laboratoire.",
        modules: [
          { code: "DEV204", title: "Python", notions: "Bases de programmation.", dept: "dev" },
          { code: "NET201", title: "Réseaux", notions: "IP, DNS, DHCP.", dept: "sys" },
          { code: "NET202", title: "Réseau local", notions: "Routeurs, switches, protocoles.", dept: "sys" },
        ],
      },
    ],
  },
  {
    num: 2,
    title: "Ingénierie et automatisation",
    goal: "Apprendre à administrer des systèmes, connecter des outils et construire des automatisations utiles.",
    outcome:
      "Savoir installer et administrer des services simples, comprendre les échanges entre applications, manipuler des bases de données et créer des automatisations testées. Les déploiements seront d'abord réalisés dans des environnements de laboratoire.",
    periods: [
      {
        label: "Mois 13–15",
        project: "Monter une infrastructure de laboratoire avec plusieurs comptes et services.",
        modules: [
          { code: "SYS301", title: "Linux avancé", notions: "Utilisateurs, permissions, services.", dept: "sys" },
          { code: "SYS302", title: "Windows Server", notions: "Comptes, domaines, stratégies.", dept: "sys" },
          { code: "SYS303", title: "Réseaux avancés", notions: "Routage, VLAN, VPN (concepts et pratique en labo).", dept: "sys" },
        ],
      },
      {
        label: "Mois 16–18",
        project: "Mettre en place une sauvegarde et suivre l'état d'un service de test.",
        modules: [
          { code: "SYS304", title: "Virtualisation", notions: "Machines virtuelles.", dept: "sys" },
          { code: "SYS305", title: "Bases de données", notions: "SQL et conception.", dept: "dev" },
          { code: "SYS306", title: "Supervision", notions: "Journaux, métriques, sauvegardes.", dept: "sys" },
        ],
      },
      {
        label: "Mois 19–21",
        project: "Automatiser un processus administratif fictif avec contrôle humain.",
        modules: [
          { code: "AUT401", title: "Python avancé", notions: "Scripts et fichiers.", dept: "ia" },
          { code: "AUT402", title: "API", notions: "Échanges entre applications.", dept: "ia" },
          { code: "AUT403", title: "Workflows", notions: "Automatisation de tâches.", dept: "ia" },
        ],
      },
      {
        label: "Mois 22–24",
        project: "Déployer une petite application et connecter un service IA de manière encadrée.",
        modules: [
          { code: "IA401", title: "Fondamentaux IA", notions: "Modèles, limites, vérification.", dept: "ia" },
          { code: "IA402", title: "Intégration", notions: "Assistants et outils IA.", dept: "ia" },
          { code: "CLD401/402", title: "Cloud & conteneurs", notions: "Services cloud, Docker, déploiement introductif.", dept: "sys" },
        ],
      },
    ],
  },
  {
    num: 3,
    title: "Cybersécurité, données et projets",
    goal: "Développer une spécialité principale, compléter ses compétences et préparer des réalisations présentables à un employeur ou à un client.",
    outcome:
      "Choisir une voie prioritaire : (A) systèmes, cloud et DevOps ; (B) cybersécurité défensive ; ou (C) automatisation, IA et données. Les autres domaines restent des compétences complémentaires.",
    periods: [
      {
        label: "Mois 25–27",
        project: "Établir un plan de sécurité pour un petit réseau fictif.",
        modules: [
          { code: "SEC501", title: "Sécurité", notions: "Principes, menaces et risques.", dept: "sec" },
          { code: "SEC502", title: "Réseaux", notions: "Segmentation, pare-feu et règles défensives.", dept: "sec" },
          { code: "SEC503", title: "Identités", notions: "Authentification et droits d'accès.", dept: "sec" },
        ],
      },
      {
        label: "Mois 28–30",
        project: "Créer un tableau de bord de suivi à partir de données de test.",
        modules: [
          { code: "SEC504", title: "Surveillance", notions: "Journaux, alertes, détection et réponse aux incidents.", dept: "sec" },
          { code: "DAT501", title: "Python Data", notions: "Manipulation de données.", dept: "dat" },
          { code: "DAT502", title: "SQL avancé", notions: "Requêtes et qualité des données.", dept: "dat" },
        ],
      },
      {
        label: "Mois 31–33",
        project: "Construire une application documentée avec tests et procédure de déploiement.",
        modules: [
          { code: "DAT503", title: "BI", notions: "Visualisation et indicateurs.", dept: "dat" },
          { code: "ENG601", title: "Architecture", notions: "Conception et documentation.", dept: "dev" },
          { code: "ENG602", title: "DevOps", notions: "Tests et déploiement continu, notions fondamentales.", dept: "sys" },
        ],
      },
      {
        label: "Mois 34–36",
        project: "Présenter un projet complet, son fonctionnement, ses limites et sa documentation.",
        modules: [
          { code: "ENG603/604", title: "Sécurité des projets et automatisation avancée", notions: "Sécuriser et automatiser ses projets.", dept: "sec" },
          { code: "BUS601", title: "Besoins clients et modèle économique", notions: "Comprendre un client, construire une offre.", dept: "dat" },
          { code: "BUS602", title: "Devis, communication et gestion", notions: "Chiffrer, communiquer, gérer.", dept: "dat" },
          { code: "PRO601", title: "Projet final", notions: "Projet complet présenté et documenté.", dept: "dat" },
        ],
      },
    ],
  },
];

export const METHOD_STEPS = [
  { n: 1, title: "Comprendre", sub: "Cours simple" },
  { n: 2, title: "Observer", sub: "Schémas & vidéos" },
  { n: 3, title: "Pratiquer", sub: "Exercices guidés" },
  { n: 4, title: "Vérifier", sub: "Évaluation" },
  { n: 5, title: "Construire", sub: "Projet concret" },
];
