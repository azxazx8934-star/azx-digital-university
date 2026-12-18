import type { Week } from "../types";

/** Semaine 1 — texte repris du chapitre 1 complet du PDF « Formation 3 mois V1 ». */
export const s01: Week = {
  num: 1,
  code: "AZX-INF-001",
  title: "Découvrir l'informatique",
  month: 1,
  notions: "Données, information, ordinateur, entrée-traitement-sortie, matériel et logiciel.",
  deliverable: "Expliquer avec tes mots ce qu'est un ordinateur et décrire le trajet d'une information.",
  source: "pdf",
  days: [
    {
      num: 1,
      title: "Informatique, donnée et information",
      plan: "Définition de l'informatique, information et donnée. Donner cinq exemples de données dans la vie quotidienne.",
      sections: [
        {
          title: "Objectifs du chapitre",
          body: `- Définir l'informatique avec ses propres mots.
- Faire la différence entre une donnée et une information.
- Décrire le fonctionnement général d'un ordinateur.
- Reconnaître matériel, logiciel, périphérique et système d'exploitation.
- Expliquer le modèle entrée → traitement → sortie → stockage.
- Identifier quelques grands domaines d'utilisation de l'informatique.`,
        },
        {
          title: "1. Qu'est-ce que l'informatique ?",
          body: `L'informatique est le domaine qui étudie le **traitement automatique de l'information** à l'aide de machines programmables, comme les ordinateurs, les serveurs et les téléphones. Elle concerne les appareils, les programmes, les données, les réseaux et les méthodes permettant de résoudre des problèmes.

Le mot important est **traitement** : une machine reçoit des données, applique des instructions et produit un résultat. Elle ne comprend pas le monde comme un être humain ; elle exécute des opérations selon les programmes et les données qu'on lui fournit.

**Exemples dans la vie quotidienne**
- Un téléphone calcule un itinéraire à partir d'une position et d'une destination.
- Une application bancaire affiche un solde à partir des données enregistrées et des opérations.
- Un navigateur demande une page à un serveur et affiche le contenu reçu.
- Un logiciel de traitement de texte permet de rédiger, corriger et enregistrer un document.`,
        },
        {
          title: "2. Donnée et information : quelle différence ?",
          body: `Une **donnée** est un élément brut : un nombre, un mot, une date, une image ou une mesure. Une **information** est une donnée interprétée dans un contexte qui lui donne du sens.

| Donnée brute | Contexte ajouté | Information obtenue |
| 38 | Température mesurée en degrés Celsius | Il fait 38 °C à l'endroit mesuré. |
| 125 | Nombre de pages d'un document | Le document contient 125 pages. |
| 13/12/2026 | Date d'une séance de formation | La séance a lieu le 13 décembre 2026. |

**À retenir :** le contexte permet de comprendre ce que représente une donnée. Le même nombre peut représenter un âge, un prix, une température ou une quantité.`,
        },
      ],
      keyPoints: [
        "L'informatique = traitement automatique de l'information par des machines programmables.",
        "Une machine exécute des instructions, elle ne « comprend » pas le monde.",
        "Donnée = élément brut ; information = donnée + contexte.",
      ],
      exercises: [
        {
          title: "Cinq données de ta vie quotidienne",
          steps: [
            "Écris cinq données brutes que tu croises aujourd'hui (un prix, une heure, un score…).",
            "Pour chacune, ajoute le contexte qui la transforme en information.",
            "Explique en une phrase pourquoi « 38 » seul ne veut rien dire.",
          ],
          correction:
            "Exemple : « 500 » (donnée) → « le pain coûte 500 FCFA » (information). « 07:30 » → « le cours commence à 7 h 30 ». Sans contexte, 38 peut être un âge, un prix ou une température : on ne sait pas ce qu'il représente.",
        },
      ],
    },
    {
      num: 2,
      title: "Qu'est-ce qu'un ordinateur ?",
      plan: "Qu'est-ce qu'un ordinateur ? Étudier le modèle entrée → traitement → sortie → stockage.",
      sections: [
        {
          title: "3. Qu'est-ce qu'un ordinateur ?",
          body: `Un ordinateur est une **machine électronique programmable** capable de recevoir des données, de les traiter selon des instructions, de produire un résultat et souvent de conserver des informations. Un ordinateur peut être un ordinateur portable, un ordinateur de bureau, un serveur ou un appareil spécialisé.

Un ordinateur n'est pas seulement l'écran. Il comprend des composants internes et externes qui travaillent ensemble. L'écran affiche les résultats, le clavier permet de saisir du texte, le processeur exécute des instructions et le stockage conserve les fichiers.`,
        },
        {
          title: "4. Le modèle : entrée → traitement → sortie → stockage",
          body: `Ce modèle est une manière simple de comprendre beaucoup de systèmes informatiques :

- **Entrée** : données fournies.
- **Traitement** : instructions exécutées.
- **Sortie** : résultat présenté.
- **Stockage** : conservation.

**Exemple : calculer une somme.** Entrée : tu saisis 12 et 8. Traitement : le programme additionne 12 + 8. Sortie : l'écran affiche 20. Stockage : si tu enregistres le résultat dans un fichier, il peut être retrouvé plus tard.

Le stockage n'est pas obligatoirement la dernière étape : un ordinateur peut enregistrer des données avant, pendant ou après un traitement. Le modèle sert à comprendre le principe, pas à imposer un ordre unique à tous les systèmes.`,
        },
      ],
      keyPoints: [
        "Un ordinateur reçoit, traite, produit un résultat et conserve.",
        "L'écran seul n'est pas un ordinateur : c'est un périphérique de sortie.",
        "Entrée → traitement → sortie → stockage aide à analyser n'importe quel système.",
      ],
      exercises: [
        {
          title: "Le trajet d'une information",
          steps: [
            "Choisis un exemple : calculer une somme, rechercher une page Web ou saisir un texte.",
            "Décris l'entrée, le traitement, la sortie et, si nécessaire, le stockage.",
            "Dessine le parcours avec des flèches dans ton cahier.",
          ],
          correction:
            "Exemple calculatrice : entrée = deux nombres ; traitement = addition ; sortie = résultat affiché. Si l'utilisateur enregistre le résultat, il y a aussi stockage.",
        },
      ],
    },
    {
      num: 3,
      title: "Matériel et logiciel",
      plan: "Matériel (hardware) et logiciel (software). Classer dix éléments dans la bonne catégorie.",
      sections: [
        {
          title: "5. Matériel et logiciel",
          body: `**Matériel (hardware)** : les parties physiques que l'on peut toucher, par exemple le clavier, l'écran, le processeur, la mémoire RAM, le disque SSD et la carte mère.

**Logiciel (software)** : les instructions et programmes qui indiquent à l'ordinateur ce qu'il doit faire. Exemples : Windows, un navigateur, un lecteur vidéo, un éditeur de texte et un jeu.

| Matériel | Logiciel |
| Clavier, souris, écran, processeur, RAM, SSD, imprimante | Windows, navigateur, calculatrice, éditeur de code, application de dessin |

Le matériel et les logiciels dépendent l'un de l'autre. Un programme a besoin du matériel pour s'exécuter ; le matériel a besoin d'instructions et d'un système pour réaliser des tâches utiles.`,
        },
        {
          title: "6. Les grandes familles de composants",
          body: `- **Processeur (CPU)** : exécute les instructions et effectue de nombreux calculs.
- **Mémoire vive (RAM)** : garde temporairement les données dont les programmes ont besoin pendant leur fonctionnement.
- **Stockage (SSD ou HDD)** : conserve les fichiers même lorsque l'appareil est éteint.
- **Carte mère** : relie les composants.
- **GPU** : traite notamment les tâches graphiques et certains calculs parallèles.

À ce stade, il suffit de comprendre le rôle général de chaque composant. Les détails techniques seront étudiés dans AZX-INF-002.`,
        },
        {
          title: "7. Système d'exploitation et applications",
          body: `Le **système d'exploitation** est le logiciel principal qui organise l'utilisation de l'ordinateur : il gère les fichiers, la mémoire, les périphériques, les comptes et le lancement des applications. Exemples : Windows, Linux, macOS, Android et iOS.

Une **application** est un logiciel conçu pour accomplir une tâche particulière : écrire un document, naviguer sur Internet, communiquer, retoucher une image ou programmer. Une application fonctionne généralement grâce aux services du système d'exploitation.`,
        },
      ],
      keyPoints: [
        "Matériel = ce qu'on touche ; logiciel = les instructions.",
        "CPU exécute, RAM garde temporairement, stockage conserve, carte mère relie.",
        "Le système d'exploitation gère les ressources ; les applications font une tâche précise.",
      ],
      exercises: [
        {
          title: "Classer les éléments",
          steps: [
            "Pour chaque élément, indique s'il s'agit de matériel, logiciel, donnée ou service : clavier, Windows, une photo enregistrée, navigateur Web, processeur, une application de calculatrice, imprimante, un fichier PDF, un service de stockage en ligne.",
            "Certains exemples peuvent être décrits sous deux angles : explique ton choix.",
          ],
          correction:
            "Clavier : matériel. Windows : logiciel (système d'exploitation). Photo enregistrée : donnée. Navigateur : logiciel. Processeur : matériel. Calculatrice : logiciel. Imprimante : matériel (périphérique). Fichier PDF : donnée. Stockage en ligne : service (qui utilise du matériel et des logiciels sur des serveurs distants).",
        },
      ],
    },
    {
      num: 4,
      title: "Familles d'appareils et usages",
      plan: "Familles d'appareils : PC, téléphone, tablette, serveur et objets connectés. Comparer leurs usages.",
      sections: [
        {
          title: "Les familles d'appareils",
          body: `Tous ces appareils suivent le même principe (entrée, traitement, sortie, stockage), mais ils sont conçus pour des usages différents. *(Partie rédigée à partir du programme du PDF, à vérifier.)*

- **Ordinateur (PC portable ou de bureau)** : écran large, clavier, puissance suffisante pour travailler, programmer, créer.
- **Téléphone (smartphone)** : petit, toujours connecté, capteurs (GPS, caméra), usage personnel et communication.
- **Tablette** : entre les deux, surtout pour lire, regarder, dessiner.
- **Serveur** : ordinateur souvent sans écran, allumé en permanence, qui répond aux demandes d'autres appareils (sites web, messagerie, stockage en ligne).
- **Objets connectés** : montres, caméras, capteurs, télévisions… de petits ordinateurs spécialisés reliés à Internet.`,
        },
        {
          title: "8. Où utilise-t-on l'informatique ?",
          body: `- **Éducation** : cours en ligne, simulations, recherche et outils pédagogiques.
- **Santé** : gestion de dossiers, imagerie, rendez-vous et recherche médicale.
- **Commerce** : gestion de stocks, commandes, paiements et relation client.
- **Transport** : navigation, réservation, suivi et planification.
- **Industrie** : contrôle de machines, conception et automatisation.
- **Communication** : messagerie, visioconférence, réseaux et partage de fichiers.
- **Recherche scientifique** : analyse de données, calculs et modélisation.`,
        },
      ],
      keyPoints: [
        "PC, téléphone, tablette, serveur et objets connectés sont tous des appareils informatiques.",
        "Un serveur répond aux demandes d'autres appareils, souvent sans écran.",
        "L'informatique est présente dans presque tous les secteurs.",
      ],
      exercises: [
        {
          title: "Comparer les appareils",
          steps: [
            "Fais un tableau à 3 colonnes : appareil, usage principal, une limite.",
            "Remplis-le pour : PC, téléphone, tablette, serveur, montre connectée.",
            "Est-ce qu'un téléphone est aussi un appareil informatique ? Justifie.",
          ],
          correction:
            "Oui. Un smartphone reçoit, traite, affiche et stocke des données grâce à des composants et à un système d'exploitation. Exemple de limite : un téléphone a un petit écran, peu pratique pour programmer longtemps.",
        },
      ],
    },
    {
      num: 5,
      title: "Découverte de ton PC",
      plan: "Découverte de ton PC : écran, clavier, pavé tactile/souris, ports visibles, système et applications.",
      sections: [
        {
          title: "Séance pratique 1 : observer ton ordinateur",
          body: `Sans démonter ton ordinateur, observe son extérieur et les informations affichées par Windows. Le but est d'apprendre à identifier les éléments et à décrire leurs fonctions.

1. Repère l'écran, le clavier, le pavé tactile ou la souris et les ports visibles.
2. Ouvre les paramètres Windows et trouve la page qui présente les informations système ou « À propos ».
3. Note le nom du processeur, la mémoire RAM installée et le type de système si ces informations sont affichées.
4. Ouvre l'Explorateur de fichiers et repère les dossiers Documents, Images et Téléchargements.
5. Crée un dossier nommé AZX_FORMATION, puis quatre sous-dossiers : COURS, EXERCICES, PROJETS et RESSOURCES.
6. Dans COURS, crée un fichier texte nommé INF001_notes.txt et écris trois choses apprises.`,
        },
        {
          title: "9. Vocabulaire essentiel",
          body: `| Terme | Définition |
| Informatique | Étude et mise en œuvre du traitement automatique de l'information. |
| Donnée | Élément brut qui peut être mesuré, enregistré ou traité. |
| Information | Donnée interprétée dans un contexte. |
| Ordinateur | Machine programmable qui traite des données. |
| Matériel / hardware | Composants physiques d'un appareil. |
| Logiciel / software | Programmes et instructions exécutés par un appareil. |
| Périphérique | Équipement relié à l'ordinateur pour l'entrée, la sortie ou le stockage. |
| Système d'exploitation | Logiciel principal qui gère les ressources de l'appareil. |
| Application | Programme destiné à une tâche particulière. |
| Stockage | Conservation des données pour les retrouver plus tard. |`,
        },
      ],
      keyPoints: [
        "Les informations système se trouvent dans Paramètres > Système > À propos.",
        "Un dossier de formation bien rangé fait gagner du temps chaque jour.",
      ],
      exercises: [
        {
          title: "Fiche de ton ordinateur",
          steps: [
            "Écris une courte description de ton ordinateur : type, processeur, RAM, système.",
            "Vérifie que le dossier AZX_FORMATION et ses 4 sous-dossiers existent.",
          ],
          correction:
            "Exemple : « Mon ordinateur est un ordinateur portable. Il possède un écran, un clavier et des ports pour connecter des périphériques. Son processeur exécute les instructions, sa mémoire RAM aide les programmes en cours d'utilisation et son stockage conserve mes fichiers. Windows est son système d'exploitation. Je peux utiliser un navigateur pour consulter le Web et VS Code pour écrire du code. »",
        },
      ],
    },
    {
      num: 6,
      title: "Révision et mini-évaluation",
      plan: "Révision, exercice pratique et mini-évaluation de 10 questions.",
      sections: [
        {
          title: "Exercices de compréhension",
          body: `1. Explique l'informatique en une ou deux phrases.
2. Quelle différence fais-tu entre une donnée et une information ? Donne un exemple.
3. Pourquoi l'écran seul n'est-il pas un ordinateur complet ?
4. Classe le clavier, Windows, le processeur et une application de dessin.
5. Quel est le rôle général du processeur ?
6. Quelle différence existe entre la RAM et le stockage ?
7. Pourquoi un ordinateur a-t-il besoin d'un système d'exploitation ?
8. Donne un exemple d'entrée, de traitement et de sortie dans une application.
9. Est-ce qu'un téléphone est aussi un appareil informatique ? Justifie.
10. Pourquoi faut-il enregistrer un fichier si on veut le retrouver plus tard ?

Réponds par écrit **sans regarder** les corrections, puis compare avec l'onglet Évaluation de la semaine.`,
        },
        {
          title: "Mini-évaluation — 20 points",
          body: `- **Partie A : définitions (5 points).** Définis : informatique, donnée, information, matériel et logiciel. 1 point par définition correcte.
- **Partie B : compréhension (5 points).** Explique en quelques lignes le rôle du processeur, de la RAM, du stockage, du système d'exploitation et d'une application.
- **Partie C : application (5 points).** Décris le modèle entrée-traitement-sortie-stockage pour une calculatrice.
- **Partie D : pratique (5 points).** Crée le dossier AZX_FORMATION et ses sous-dossiers, puis fournis une courte description de ton ordinateur.

**Critères de réussite**
- 17–20 : très bonne compréhension ; tu peux passer au chapitre suivant.
- 14–16 : acquis satisfaisants ; révise les notions qui restent floues.
- 10–13 : compréhension partielle ; refais les exemples et exercices.
- 0–9 : reprends le cours progressivement avant de continuer.

Ne confonds pas réussite au questionnaire et maîtrise pratique. Il faut être capable de refaire les tâches sur ton ordinateur sans suivre mécaniquement les étapes.`,
        },
      ],
      keyPoints: ["Avancer vite sans comprendre n'est pas l'objectif."],
      exercises: [
        {
          title: "Passe le quiz de la semaine",
          steps: ["Ouvre l'onglet « Évaluation » de la semaine 1 et réponds aux 10 questions."],
        },
      ],
      videos: [
        { title: "Computer & Technology Basics for Absolute Beginners (freeCodeCamp / GCFGlobal)", url: "https://www.youtube.com/watch?v=y2kg3MOk1sY", lang: "en" },
      ],
    },
  ],
  quiz: [
    { id: "q1", q: "Quelle est la meilleure définition de l'informatique ?", choices: ["L'étude des écrans et claviers", "Le traitement automatique de l'information par des machines programmables", "L'utilisation d'Internet", "La réparation des ordinateurs"], answer: 1, explain: "L'informatique étudie le traitement automatique de l'information à l'aide de machines programmables." },
    { id: "q2", q: "« 38 » tout seul, c'est…", choices: ["Une information", "Une donnée", "Un logiciel", "Un périphérique"], answer: 1, explain: "Sans contexte, 38 est une donnée brute. « Il fait 38 °C » serait une information." },
    { id: "q3", q: "Qu'est-ce qui transforme une donnée en information ?", choices: ["Le contexte", "La vitesse du processeur", "L'écran", "Internet"], answer: 0, explain: "Le contexte donne du sens à la donnée." },
    { id: "q4", q: "Dans une calculatrice, l'addition de 12 + 8 correspond à…", choices: ["L'entrée", "Le traitement", "La sortie", "Le stockage"], answer: 1, explain: "Saisir 12 et 8 = entrée ; additionner = traitement ; afficher 20 = sortie." },
    { id: "q5", q: "Lequel est du matériel ?", choices: ["Windows", "Un navigateur", "Le processeur", "Un fichier PDF"], answer: 2, explain: "Le processeur est un composant physique. Windows et le navigateur sont des logiciels, le PDF est une donnée." },
    { id: "q6", q: "Quel composant garde les fichiers même quand l'appareil est éteint ?", choices: ["La RAM", "Le stockage (SSD/HDD)", "Le processeur", "L'écran"], answer: 1, explain: "La RAM est temporaire ; le stockage conserve les fichiers." },
    { id: "q7", q: "Pourquoi l'écran seul n'est-il pas un ordinateur ?", choices: ["Parce qu'il est trop petit", "Parce que c'est un périphérique de sortie qui ne traite pas les données", "Parce qu'il n'a pas de couleur", "Parce qu'il n'est pas connecté"], answer: 1, explain: "L'écran affiche les résultats mais ne réalise pas les traitements." },
    { id: "q8", q: "Quel est le rôle du système d'exploitation ?", choices: ["Afficher des vidéos", "Gérer les fichiers, la mémoire, les périphériques et lancer les applications", "Remplacer le processeur", "Protéger l'écran"], answer: 1, explain: "Il coordonne les ressources de l'appareil et permet aux applications de fonctionner." },
    { id: "q9", q: "Un smartphone est-il un appareil informatique ?", choices: ["Non, c'est juste un téléphone", "Oui, il reçoit, traite, affiche et stocke des données", "Seulement s'il a Internet", "Seulement s'il a un clavier"], answer: 1, explain: "Il a des composants et un système d'exploitation, comme un ordinateur." },
    { id: "q10", q: "Pourquoi faut-il enregistrer un fichier ?", choices: ["Pour qu'il aille plus vite", "Parce que ce qui est seulement en mémoire temporaire peut être perdu à l'arrêt", "Pour libérer l'écran", "Ce n'est pas nécessaire"], answer: 1, explain: "Sans enregistrement, l'information présente seulement en RAM peut être perdue." },
  ],
  openQuestions: [
    { q: "Explique l'informatique en une ou deux phrases.", answer: "L'informatique est le domaine qui permet de traiter automatiquement des informations à l'aide de machines programmables." },
    { q: "Quelle différence entre une donnée et une information ?", answer: "Une donnée est un élément brut. Une information est une donnée replacée dans un contexte. Exemple : « 38 » est une donnée ; « la température est de 38 °C » est une information." },
    { q: "Pourquoi l'écran seul n'est-il pas un ordinateur complet ?", answer: "L'écran est un périphérique de sortie. Il affiche les résultats, mais ne réalise pas seul les traitements : il faut aussi les composants internes et les logiciels." },
    { q: "Classe le clavier, Windows, le processeur et une application de dessin.", answer: "Clavier : matériel. Windows : logiciel/système d'exploitation. Processeur : matériel. Application de dessin : logiciel." },
    { q: "Quel est le rôle général du processeur ?", answer: "Il exécute les instructions des programmes et réalise des opérations." },
    { q: "Quelle différence entre la RAM et le stockage ?", answer: "La RAM conserve temporairement les données utilisées pendant le fonctionnement. Le stockage conserve les fichiers plus durablement, même après l'arrêt de l'appareil." },
    { q: "Pourquoi un ordinateur a-t-il besoin d'un système d'exploitation ?", answer: "Il coordonne les ressources de l'appareil, gère les fichiers et périphériques et permet aux applications de fonctionner." },
    { q: "Donne un exemple d'entrée, de traitement et de sortie.", answer: "Exemple calculatrice : entrée = deux nombres ; traitement = addition ; sortie = résultat affiché. Si l'utilisateur enregistre le résultat, il y a aussi stockage." },
    { q: "Un téléphone est-il un appareil informatique ?", answer: "Oui. Un smartphone reçoit, traite, affiche et stocke des données grâce à des composants et à un système d'exploitation." },
    { q: "Pourquoi enregistrer un fichier ?", answer: "Sans enregistrement, une information présente seulement en mémoire temporaire ou dans une application peut être perdue à la fermeture ou à l'arrêt." },
  ],
  selfCheck: [
    "Je sais définir informatique, donnée et information.",
    "Je sais distinguer matériel et logiciel.",
    "Je peux expliquer entrée, traitement, sortie et stockage.",
    "J'ai créé mon dossier de formation.",
    "J'ai répondu aux exercices sans recopier les corrections.",
  ],
};
