import type { Week } from "../types";

/**
 * Semaines 2 à 5. Le programme jour par jour vient du PDF « Formation 3 mois V1 ».
 * Les explications, exercices et quiz ont été rédigés par Claude à partir de ce programme :
 * ils sont marqués « à vérifier » dans l'appli.
 */

export const s02: Week = {
  num: 2,
  code: "AZX-INF-002",
  title: "Comprendre le matériel",
  month: 1,
  notions: "CPU, RAM, stockage, carte mère, périphériques, ports, unités et performances.",
  deliverable: "Identifier les principaux composants et expliquer leur fonction sans ouvrir le PC.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Le processeur (CPU)",
      plan: "Processeur (CPU) : rôle, cœurs, fréquence et limites de la comparaison avec un cerveau.",
      sections: [
        {
          title: "Rôle du processeur",
          body: `Le **processeur** (CPU, *Central Processing Unit*) exécute les instructions des programmes, une à une, à très grande vitesse : additionner, comparer, copier une valeur, sauter à une autre instruction.

- **Cœurs** : un processeur moderne contient plusieurs cœurs. Chaque cœur peut exécuter des instructions en parallèle des autres. Un processeur 8 cœurs peut mener plusieurs tâches en même temps.
- **Fréquence** : exprimée en gigahertz (GHz). 3 GHz = environ 3 milliards de cycles par seconde. Plus la fréquence est haute, plus un cœur va vite, mais ce n'est pas le seul critère (génération, architecture, cache comptent aussi).

**Pourquoi le CPU n'est pas un cerveau :** il ne pense pas, ne comprend pas et n'a pas d'intention. Il exécute exactement ce que le programme lui dit, même si c'est une erreur. La comparaison est utile pour retenir « c'est lui qui calcule », mais elle s'arrête là.`,
        },
      ],
      keyPoints: ["Le CPU exécute les instructions.", "Cœurs = tâches en parallèle ; fréquence (GHz) = vitesse d'un cœur.", "Le CPU ne pense pas : il obéit au programme."],
      exercises: [
        {
          title: "Trouver ton processeur",
          steps: ["Ouvre Paramètres > Système > À propos.", "Note le nom exact du processeur.", "Ouvre le Gestionnaire des tâches (Ctrl + Maj + Échap) > Performances > Processeur et note le nombre de cœurs et la vitesse."],
          correction: "Exemple : « Intel Core i5-1135G7, 4 cœurs, 2,4 GHz ». Le nom contient la marque, la gamme et le modèle.",
        },
      ],
    },
    {
      num: 2,
      title: "La mémoire vive (RAM)",
      plan: "Mémoire vive (RAM) : rôle temporaire, différence avec le stockage et effet sur le multitâche.",
      sections: [
        {
          title: "Une mémoire de travail",
          body: `La **RAM** (*Random Access Memory*) garde les données et programmes **en cours d'utilisation**. Elle est très rapide, mais **volatile** : tout son contenu disparaît quand l'ordinateur s'éteint.

**Analogie :** le stockage est l'armoire où tu ranges tes cahiers, la RAM est le bureau sur lequel tu les ouvres pour travailler. Un grand bureau permet d'ouvrir plus de cahiers en même temps.

**Effet sur le multitâche :** chaque application ouverte occupe de la RAM. Quand elle est pleine, l'ordinateur utilise le stockage comme mémoire de secours, ce qui est beaucoup plus lent : tout ralentit. 8 Go est un minimum confortable aujourd'hui pour étudier et programmer, 16 Go est plus à l'aise.`,
        },
      ],
      keyPoints: ["RAM = mémoire de travail rapide et temporaire.", "Elle se vide à l'arrêt.", "Plus de RAM = plus d'applications ouvertes sans ralentir."],
      exercises: [
        {
          title: "Observer la RAM",
          steps: ["Dans le Gestionnaire des tâches > Performances > Mémoire, note la quantité totale et la quantité utilisée.", "Ouvre 5 onglets de navigateur et observe l'évolution.", "Ferme-les et observe à nouveau."],
          correction: "La mémoire utilisée augmente avec chaque onglet puis redescend quand on les ferme : la RAM sert aux programmes ouverts.",
        },
      ],
    },
    {
      num: 3,
      title: "Le stockage : HDD et SSD",
      plan: "Stockage HDD/SSD : fichiers conservés, capacité, vitesse et sauvegardes.",
      sections: [
        {
          title: "Conserver durablement",
          body: `Le **stockage** conserve les fichiers et les programmes, même éteint.

- **HDD** (disque dur) : plateaux magnétiques qui tournent. Grande capacité, pas cher, mais lent et fragile aux chocs.
- **SSD** : mémoire électronique sans pièce mobile. Beaucoup plus rapide (démarrage en quelques secondes), plus résistant, un peu plus cher.

**Unités :** 1 octet = 8 bits. 1 Ko ≈ 1 000 octets, 1 Mo ≈ 1 000 Ko, 1 Go ≈ 1 000 Mo, 1 To ≈ 1 000 Go. Une photo ≈ 3 Mo, un film ≈ 2 à 5 Go.

**Sauvegarde :** un stockage peut tomber en panne. La règle simple : garder au moins **une copie** de tes fichiers importants ailleurs (clé USB, disque externe, cloud).`,
        },
      ],
      keyPoints: ["Stockage = conservation durable.", "SSD rapide, HDD grande capacité.", "Toujours avoir une copie de sauvegarde."],
      exercises: [
        {
          title: "Ton stockage",
          steps: ["Dans l'Explorateur, clic droit sur le disque C: > Propriétés : note la capacité totale et l'espace libre.", "Dans le Gestionnaire des tâches > Performances > Disque, regarde s'il s'agit d'un SSD ou d'un HDD.", "Copie ton dossier AZX_FORMATION sur une clé USB ou dans un cloud."],
        },
      ],
    },
    {
      num: 4,
      title: "Carte mère, alimentation, refroidissement, GPU",
      plan: "Carte mère, alimentation, refroidissement et carte graphique (GPU). Comprendre leurs relations.",
      sections: [
        {
          title: "Les composants qui relient et soutiennent",
          body: `- **Carte mère** : le grand circuit sur lequel tout est branché. Elle fait communiquer le CPU, la RAM, le stockage et les périphériques.
- **Alimentation** : transforme le courant de la prise en tensions adaptées aux composants (ou passe par la batterie sur un portable).
- **Refroidissement** : ventilateurs et radiateurs évacuent la chaleur produite. Un PC qui chauffe trop ralentit pour se protéger.
- **GPU** (carte graphique) : calcule l'image affichée. Il exécute énormément de petits calculs en parallèle, ce qui le rend aussi utile pour les jeux, la vidéo et l'intelligence artificielle. Il peut être intégré au processeur ou séparé.

**Relations :** l'alimentation nourrit tout, la carte mère relie tout, le CPU dirige, la RAM sert de bureau, le stockage d'armoire, le GPU dessine, le refroidissement évite la surchauffe.`,
        },
      ],
      keyPoints: ["La carte mère relie tous les composants.", "Le GPU calcule en parallèle (images, IA).", "La chaleur fait ralentir un PC."],
      exercises: [
        {
          title: "Schéma des relations",
          steps: ["Dessine un schéma avec la carte mère au centre.", "Relie-y CPU, RAM, stockage, GPU, alimentation et refroidissement.", "Écris une phrase de rôle sous chaque composant."],
        },
      ],
    },
    {
      num: 5,
      title: "Périphériques et ports",
      plan: "Périphériques d'entrée/sortie, ports USB, HDMI, audio et réseau. Ne rien démonter.",
      sections: [
        {
          title: "Entrée, sortie, les deux",
          body: `Un **périphérique** est un équipement relié à l'ordinateur.

- **Entrée** : clavier, souris, micro, webcam, scanner.
- **Sortie** : écran, haut-parleurs, imprimante.
- **Entrée et sortie** : clé USB, casque avec micro, écran tactile.

**Ports courants :**
- **USB-A / USB-C** : périphériques, clés, charge (USB-C est réversible).
- **HDMI** : envoyer l'image et le son vers un écran ou une télé.
- **Jack audio 3,5 mm** : casque, écouteurs.
- **RJ45 (Ethernet)** : câble réseau.

**Règle de sécurité :** on observe sans démonter. Ouvrir un PC peut l'abîmer et annuler la garantie.`,
        },
      ],
      keyPoints: ["Périphériques d'entrée, de sortie ou les deux.", "USB, HDMI, jack, RJ45 sont les ports les plus courants."],
      exercises: [
        {
          title: "Inventaire des ports",
          steps: ["Repère chaque port visible sur ton PC.", "Note son nom et à quoi il sert.", "Classe 8 périphériques en entrée, sortie, ou les deux."],
        },
      ],
    },
    {
      num: 6,
      title: "Fiche descriptive de ton ordinateur",
      plan: "Créer une fiche descriptive de ton ordinateur à partir des informations affichées par Windows.",
      sections: [
        {
          title: "Rassembler les informations",
          body: `Crée dans AZX_FORMATION/EXERCICES un fichier **fiche_pc.txt** avec :

- Type d'appareil (portable, bureau)
- Système d'exploitation et version
- Processeur (nom, cœurs, fréquence)
- RAM totale
- Stockage (type SSD/HDD, capacité, espace libre)
- Carte graphique (Gestionnaire des tâches > Performances > GPU)
- Ports disponibles

Pour chaque ligne, ajoute une phrase : « à quoi ça sert ». C'est ce qui montre que tu as compris, pas seulement recopié.`,
        },
      ],
      keyPoints: ["Une bonne fiche explique le rôle de chaque composant."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Passe l'évaluation de la semaine 2."] }],
    },
  ],
  quiz: [
    { id: "q1", q: "Que fait le processeur ?", choices: ["Il conserve les fichiers", "Il exécute les instructions", "Il affiche l'image", "Il fournit le courant"], answer: 1, explain: "Le CPU exécute les instructions des programmes." },
    { id: "q2", q: "Que signifie un processeur « 8 cœurs » ?", choices: ["Il a 8 Go de RAM", "Il peut exécuter plusieurs tâches en parallèle", "Il tourne à 8 GHz", "Il a 8 ports USB"], answer: 1, explain: "Chaque cœur exécute des instructions en parallèle." },
    { id: "q3", q: "La RAM perd son contenu…", choices: ["Jamais", "Quand l'ordinateur s'éteint", "Chaque heure", "Quand on branche une clé USB"], answer: 1, explain: "La RAM est volatile." },
    { id: "q4", q: "Ton PC ralentit avec beaucoup d'onglets ouverts. La cause la plus probable ?", choices: ["L'écran est trop petit", "La RAM est pleine", "Le clavier est usé", "Le port HDMI est libre"], answer: 1, explain: "Quand la RAM est pleine, le système utilise le stockage, bien plus lent." },
    { id: "q5", q: "Quel stockage est le plus rapide ?", choices: ["HDD", "SSD", "CD", "Disquette"], answer: 1, explain: "Le SSD n'a pas de pièce mobile et est bien plus rapide." },
    { id: "q6", q: "1 Go vaut environ…", choices: ["1 000 Ko", "1 000 Mo", "1 000 To", "8 octets"], answer: 1, explain: "Ko < Mo < Go < To, environ ×1 000 à chaque fois." },
    { id: "q7", q: "Quel composant relie tous les autres ?", choices: ["La carte mère", "Le GPU", "La RAM", "L'alimentation"], answer: 0, explain: "La carte mère fait communiquer les composants." },
    { id: "q8", q: "Pourquoi le GPU est-il utile en IA ?", choices: ["Il a plus de ports", "Il fait énormément de calculs en parallèle", "Il stocke les modèles", "Il refroidit le PC"], answer: 1, explain: "Le calcul parallèle sert autant aux images qu'à l'IA." },
    { id: "q9", q: "Le port HDMI sert à…", choices: ["Brancher un câble réseau", "Envoyer image et son vers un écran", "Charger une souris", "Brancher un casque"], answer: 1, explain: "HDMI transporte l'image et le son." },
    { id: "q10", q: "Une webcam est un périphérique…", choices: ["D'entrée", "De sortie", "De stockage", "D'alimentation"], answer: 0, explain: "Elle fait entrer des images dans l'ordinateur." },
  ],
};

export const s03: Week = {
  num: 3,
  code: "AZX-INF-003",
  title: "Systèmes et fichiers",
  month: 1,
  notions: "Système d'exploitation, Windows, dossiers, extensions, chemins, installation et mises à jour.",
  deliverable: "Organiser un espace de travail propre et retrouver rapidement ses fichiers.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Système, application, fichier",
      plan: "Rôle d'un système d'exploitation ; différence entre système, application et fichier.",
      sections: [
        {
          title: "Trois choses différentes",
          body: `- Le **système d'exploitation** (Windows, Linux, Android…) est le chef d'orchestre : il démarre l'ordinateur, gère la mémoire, les fichiers, les périphériques, les comptes et lance les applications.
- Une **application** (navigateur, VS Code, lecteur vidéo) fait une tâche précise en s'appuyant sur le système.
- Un **fichier** est un ensemble de données enregistré sous un nom (photo.jpg, cours.pdf). L'application l'ouvre, le système le range.

**Exemple :** tu double-cliques sur cours.pdf. Le système voit l'extension .pdf, lance l'application associée (lecteur PDF), qui lit le fichier et l'affiche.`,
        },
      ],
      keyPoints: ["Système = chef d'orchestre.", "Application = tâche précise.", "Fichier = données enregistrées sous un nom."],
      exercises: [{ title: "Classer", steps: ["Classe en système, application ou fichier : Windows, Chrome, photo.jpg, Android, VS Code, notes.txt, Linux, Word, rapport.docx."], correction: "Système : Windows, Android, Linux. Application : Chrome, VS Code, Word. Fichier : photo.jpg, notes.txt, rapport.docx." }],
    },
    {
      num: 2,
      title: "L'interface de Windows",
      plan: "Bureau, fenêtres, barre des tâches, paramètres et gestionnaire de fichiers sous Windows.",
      sections: [
        {
          title: "Se repérer",
          body: `- **Bureau** : l'écran de fond, avec quelques raccourcis.
- **Barre des tâches** : en bas, avec le bouton Démarrer, la recherche et les applications ouvertes.
- **Fenêtres** : chaque application s'ouvre dans une fenêtre qu'on peut réduire, agrandir ou fermer.
- **Paramètres** (Windows + I) : réglages du système.
- **Explorateur de fichiers** (Windows + E) : pour parcourir dossiers et fichiers.

**Raccourcis utiles :** Alt + Tab (changer de fenêtre), Windows + D (afficher le bureau), Ctrl + C / Ctrl + V (copier / coller), Ctrl + Z (annuler).`,
        },
      ],
      keyPoints: ["Windows + E ouvre l'Explorateur, Windows + I les Paramètres.", "Alt + Tab change de fenêtre."],
      exercises: [{ title: "Pratique des raccourcis", steps: ["Ouvre 3 applications.", "Passe de l'une à l'autre avec Alt + Tab.", "Affiche le bureau avec Windows + D.", "Ouvre l'Explorateur et les Paramètres au clavier."] }],
    },
    {
      num: 3,
      title: "Manipuler fichiers et dossiers",
      plan: "Créer, nommer, déplacer, copier, renommer et supprimer des dossiers et fichiers d'exercice.",
      sections: [
        {
          title: "Les gestes de base",
          body: `- **Créer** : clic droit > Nouveau > Dossier (ou Ctrl + Maj + N).
- **Renommer** : sélectionner puis F2.
- **Copier** : Ctrl + C puis Ctrl + V (l'original reste).
- **Déplacer** : Ctrl + X puis Ctrl + V (l'original part).
- **Supprimer** : Suppr (va dans la Corbeille, récupérable). Maj + Suppr supprime définitivement : à éviter.

**Bien nommer :** des noms courts et clairs, sans accents ni espaces si possible (ex. \`exercice_html_01.html\`). Ça évite des problèmes plus tard en programmation.`,
        },
      ],
      keyPoints: ["Copier garde l'original, déplacer non.", "La Corbeille permet de récupérer.", "Noms sans espaces ni accents pour le code."],
      exercises: [{ title: "Bac à sable", steps: ["Dans EXERCICES, crée un dossier test.", "Crée 3 fichiers texte dedans.", "Renomme-les, copie-en un, déplace-en un autre dans COURS.", "Supprime le dossier test puis restaure-le depuis la Corbeille."] }],
    },
    {
      num: 4,
      title: "Extensions, chemins et arborescence",
      plan: "Extensions (.txt, .pdf, .jpg, .html, .css, .js), chemins et arborescence.",
      sections: [
        {
          title: "Le type et l'adresse d'un fichier",
          body: `L'**extension** indique le type de fichier : .txt (texte), .pdf (document), .jpg/.png (image), .html (page web), .css (style), .js (JavaScript).

Pour les voir : Explorateur > Affichage > Afficher > **Extensions de noms de fichiers**. Active-le, c'est indispensable pour coder.

Les dossiers forment une **arborescence** (un arbre). Le **chemin** est l'adresse d'un fichier dans cet arbre :

\`\`\`
C:\\Users\\Azx\\Documents\\AZX_FORMATION\\COURS\\INF001_notes.txt
\`\`\`

Sous Windows, on sépare par \`\\\`. Sous Linux et sur le Web, par \`/\`.`,
        },
      ],
      keyPoints: ["L'extension dit le type du fichier.", "Le chemin est l'adresse du fichier.", "Afficher les extensions dans l'Explorateur."],
      exercises: [{ title: "Trouver un chemin", steps: ["Active l'affichage des extensions.", "Clic droit sur INF001_notes.txt > Copier en tant que chemin d'accès.", "Colle le chemin dans ton carnet et repère chaque dossier."] }],
    },
    {
      num: 5,
      title: "Découvrir Linux et le terminal",
      plan: "Notions Linux : distribution, terminal, commandes simples de navigation et différence avec Windows.",
      sections: [
        {
          title: "Linux en bref",
          body: `**Linux** est un système d'exploitation libre, très utilisé sur les serveurs. Il existe plusieurs **distributions** (Ubuntu, Debian, Fedora) : le même cœur avec des outils différents.

Le **terminal** permet de donner des ordres en tapant du texte :

\`\`\`
pwd          # affiche le dossier où je suis
ls           # liste le contenu
cd COURS     # entre dans le dossier COURS
cd ..        # remonte d'un niveau
mkdir test   # crée un dossier
\`\`\`

Sous Windows, PowerShell accepte aussi \`ls\`, \`cd\`, \`pwd\` et \`mkdir\` : tu peux t'entraîner sans installer Linux.

**Différences :** Linux distingue majuscules et minuscules (Cours ≠ cours), utilise \`/\` dans les chemins et n'a pas de lettres de lecteur (C:).`,
        },
      ],
      keyPoints: ["Linux domine les serveurs.", "pwd, ls, cd, mkdir pour naviguer.", "Linux distingue majuscules et minuscules."],
      exercises: [{ title: "Premiers pas au terminal", steps: ["Ouvre PowerShell.", "Va dans ton dossier AZX_FORMATION avec cd.", "Liste le contenu avec ls.", "Crée un dossier terminal_test avec mkdir, puis vérifie qu'il apparaît dans l'Explorateur."] }],
    },
    {
      num: 6,
      title: "Organiser ton dossier AZX",
      plan: "Organiser un dossier AZX avec sous-dossiers Cours, Exercices, Projets et Ressources.",
      sections: [
        {
          title: "Un espace de travail propre",
          body: `Organise ainsi :

\`\`\`
AZX_FORMATION/
  COURS/        notes par semaine (S01, S02…)
  EXERCICES/    un dossier par semaine
  PROJETS/      projet_mois1, projet_mois2, projet_mois3
  RESSOURCES/   PDF, liens, images
\`\`\`

**Installation et mises à jour :** installe uniquement depuis les sites officiels ou le Microsoft Store. Les mises à jour corrigent des failles de sécurité : ne les repousse pas indéfiniment.`,
        },
      ],
      keyPoints: ["Une structure fixe = retrouver vite.", "Installer seulement depuis des sources officielles.", "Faire les mises à jour."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Range tes fichiers selon la structure, puis passe l'évaluation de la semaine 3."] }],
    },
  ],
  quiz: [
    { id: "q1", q: "Qui lance les applications et gère la mémoire ?", choices: ["Le fichier", "Le système d'exploitation", "Le navigateur", "L'écran"], answer: 1, explain: "C'est le rôle du système d'exploitation." },
    { id: "q2", q: "VS Code est…", choices: ["Un système d'exploitation", "Une application", "Un fichier", "Un périphérique"], answer: 1, explain: "C'est une application d'édition de code." },
    { id: "q3", q: "Quel raccourci ouvre l'Explorateur de fichiers ?", choices: ["Windows + E", "Alt + F4", "Ctrl + Z", "Windows + L"], answer: 0, explain: "Windows + E." },
    { id: "q4", q: "Différence entre copier et déplacer ?", choices: ["Aucune", "Copier garde l'original, déplacer non", "Déplacer garde l'original", "Copier supprime le fichier"], answer: 1, explain: "Copier crée un double ; déplacer change l'emplacement." },
    { id: "q5", q: "Quelle extension correspond à une page web ?", choices: [".jpg", ".html", ".pdf", ".txt"], answer: 1, explain: ".html est une page web." },
    { id: "q6", q: "Qu'est-ce qu'un chemin ?", choices: ["Un câble réseau", "L'adresse d'un fichier dans l'arborescence", "Un raccourci clavier", "Un type de fichier"], answer: 1, explain: "Le chemin indique où se trouve le fichier." },
    { id: "q7", q: "Quelle commande affiche le dossier courant ?", choices: ["ls", "cd", "pwd", "mkdir"], answer: 2, explain: "pwd = print working directory." },
    { id: "q8", q: "Sous Linux, « Cours » et « cours » sont…", choices: ["Le même dossier", "Deux noms différents", "Interdits", "Des fichiers système"], answer: 1, explain: "Linux distingue majuscules et minuscules." },
    { id: "q9", q: "Où installer un logiciel en sécurité ?", choices: ["N'importe quel site de téléchargement", "Le site officiel ou le Store", "Un lien reçu par message inconnu", "Une version piratée"], answer: 1, explain: "Les sources officielles limitent le risque de virus." },
    { id: "q10", q: "Maj + Suppr…", choices: ["Envoie à la Corbeille", "Supprime définitivement", "Renomme", "Copie"], answer: 1, explain: "Le fichier ne passe pas par la Corbeille." },
  ],
};

export const s04: Week = {
  num: 4,
  code: "AZX-INF-004",
  title: "Internet et Web",
  month: 1,
  notions: "Réseau, routeur, Wi-Fi, navigateur, URL, DNS, HTTP/HTTPS, serveur et client.",
  deliverable: "Expliquer comment ton navigateur obtient une page Web.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Internet n'est pas le Web",
      plan: "Différence entre Internet et le Web ; réseau local et réseau mondial.",
      sections: [
        {
          title: "Deux notions souvent confondues",
          body: `- **Internet** : le réseau mondial qui relie des milliards d'appareils (câbles, antennes, routeurs). C'est l'infrastructure, la « route ».
- **Le Web** : un service qui utilise Internet pour consulter des pages reliées par des liens. C'est un des « véhicules » sur la route, comme l'e-mail ou WhatsApp.

**Réseau local (LAN)** : les appareils de ta maison reliés à ta box ou à ton téléphone en partage de connexion.
**Réseau mondial (WAN / Internet)** : l'ensemble des réseaux reliés entre eux.`,
        },
      ],
      keyPoints: ["Internet = le réseau ; Web = un service qui l'utilise.", "LAN = local ; Internet = réseau de réseaux."],
      exercises: [{ title: "Classer les services", steps: ["Lesquels utilisent le Web ? Lire un article, envoyer un WhatsApp, regarder YouTube dans le navigateur, un e-mail dans une application, une mise à jour Windows."], correction: "Web (navigateur) : article, YouTube dans le navigateur. Les autres utilisent Internet sans forcément passer par le Web." }],
    },
    {
      num: 2,
      title: "Box, Wi-Fi et adresse IP",
      plan: "Modem/routeur, Wi-Fi, câble Ethernet, adresse IP et rôle du fournisseur d'accès.",
      sections: [
        {
          title: "Comment tu te connectes",
          body: `- **Fournisseur d'accès (FAI)** : l'opérateur qui te relie à Internet (fibre, ADSL, 4G/5G).
- **Modem / routeur (la box)** : le modem convertit le signal de l'opérateur ; le routeur distribue la connexion aux appareils de la maison. Un téléphone en partage de connexion joue ce rôle.
- **Wi-Fi** : connexion sans fil ; **Ethernet** : connexion par câble RJ45, plus stable.
- **Adresse IP** : le numéro qui identifie un appareil sur un réseau, comme une adresse postale. Ex. \`192.168.1.12\` (adresse locale) ou une adresse publique donnée par le FAI.`,
        },
      ],
      keyPoints: ["Le FAI te relie à Internet.", "Le routeur distribue la connexion.", "L'adresse IP identifie un appareil."],
      exercises: [{ title: "Ton adresse IP", steps: ["Ouvre PowerShell et tape : ipconfig", "Repère l'« Adresse IPv4 » de ta carte Wi-Fi ou Ethernet.", "Note aussi la « Passerelle par défaut » : c'est ton routeur."] }],
    },
    {
      num: 3,
      title: "Navigateur, moteur de recherche, cache et cookies",
      plan: "Navigateur, moteur de recherche, onglet, cache et cookies (notions de base).",
      sections: [
        {
          title: "Les outils du Web",
          body: `- **Navigateur** (Chrome, Firefox, Edge) : l'application qui affiche les pages web.
- **Moteur de recherche** (Google, Bing, DuckDuckGo) : un site qui trouve des pages. Ce n'est pas le navigateur.
- **Onglet** : une page ouverte dans le navigateur.
- **Cache** : copie locale de fichiers déjà téléchargés pour afficher plus vite la prochaine fois.
- **Cookies** : petits fichiers qu'un site dépose pour se souvenir de toi (connexion, panier, préférences). Certains servent à la publicité et au suivi.`,
        },
      ],
      keyPoints: ["Navigateur ≠ moteur de recherche.", "Cache = accélérer ; cookies = se souvenir."],
      exercises: [{ title: "Explorer ton navigateur", steps: ["Trouve dans les paramètres où voir et supprimer les cookies et le cache.", "Ne supprime rien d'important : observe seulement.", "Écris la différence entre navigateur et moteur de recherche."] }],
    },
    {
      num: 4,
      title: "URL, domaine, DNS et IP",
      plan: "URL, nom de domaine, DNS et adresse IP : comprendre le parcours simplifié d'une requête.",
      sections: [
        {
          title: "Décortiquer une adresse",
          body: `\`https://www.exemple.com/cours/html?page=2\`

- \`https\` : le protocole.
- \`www.exemple.com\` : le **nom de domaine**.
- \`/cours/html\` : le chemin de la page sur le serveur.
- \`?page=2\` : un paramètre.

Les ordinateurs communiquent avec des adresses IP, pas des noms. Le **DNS** est l'annuaire d'Internet : il traduit \`exemple.com\` en adresse IP.

**Parcours simplifié :** tu tapes l'URL → le navigateur demande au DNS l'IP du domaine → il contacte le serveur à cette IP → le serveur renvoie la page.`,
        },
      ],
      keyPoints: ["URL = protocole + domaine + chemin.", "DNS = annuaire qui donne l'IP d'un domaine."],
      exercises: [{ title: "Interroger le DNS", steps: ["Dans PowerShell, tape : nslookup wikipedia.org", "Note l'adresse IP renvoyée.", "Découpe 3 URL que tu utilises en protocole, domaine et chemin."] }],
    },
    {
      num: 5,
      title: "Client, serveur, HTTP et HTTPS",
      plan: "Client, serveur, requête/réponse, HTTP et HTTPS ; pourquoi le cadenas ne garantit pas qu'un site est honnête.",
      sections: [
        {
          title: "Le dialogue du Web",
          body: `- **Client** : celui qui demande (ton navigateur).
- **Serveur** : celui qui répond (l'ordinateur qui héberge le site).
- **Requête / réponse** : le client envoie une requête (« donne-moi /cours »), le serveur renvoie une réponse (la page, ou une erreur comme **404** = introuvable).
- **HTTP** : le protocole de ce dialogue. **HTTPS** : la même chose, mais **chiffrée** : personne sur le trajet ne peut lire ou modifier les échanges.

**Attention :** le cadenas signifie seulement que la connexion est chiffrée. Un site d'arnaque peut aussi avoir un cadenas. Vérifie toujours l'adresse exacte du site.`,
        },
      ],
      keyPoints: ["Client demande, serveur répond.", "HTTPS = connexion chiffrée.", "Cadenas ≠ site honnête."],
      exercises: [{ title: "Observer les requêtes", steps: ["Ouvre un site, appuie sur F12 > onglet Réseau (Network), puis recharge la page.", "Observe la liste des requêtes et leur code (200 = OK).", "Tape une adresse inexistante sur un site pour voir une erreur 404."] }],
    },
    {
      num: 6,
      title: "Dessiner le parcours d'une page",
      plan: "Dessiner le parcours simplifié entre ton navigateur et un site Web.",
      sections: [
        {
          title: "Synthèse",
          body: `Dessine ce parcours avec des flèches :

1. Tu tapes l'URL dans le navigateur (client).
2. Le navigateur demande au **DNS** l'adresse IP du domaine.
3. La requête passe par ton **routeur**, puis ton **FAI**, puis Internet.
4. Elle arrive au **serveur**, qui prépare la réponse.
5. La réponse (HTML, CSS, images) revient par le même chemin.
6. Le navigateur affiche la page.

Ajoute où se trouve le chiffrement HTTPS (sur tout le trajet entre navigateur et serveur).`,
        },
      ],
      keyPoints: ["Navigateur → DNS → routeur → FAI → Internet → serveur → retour."],
      exercises: [{ title: "Projet fin de mois 1", steps: ["Range ton schéma dans PROJETS/projet_mois1.", "Passe l'évaluation de la semaine 4."] }],
    },
  ],
  quiz: [
    { id: "q1", q: "Le Web est…", choices: ["Un synonyme d'Internet", "Un service qui utilise Internet", "Un câble", "Un navigateur"], answer: 1, explain: "Internet est le réseau ; le Web est un service qui l'utilise." },
    { id: "q2", q: "Le routeur sert à…", choices: ["Afficher les pages", "Distribuer la connexion aux appareils", "Traduire les domaines", "Stocker les fichiers"], answer: 1, explain: "Il répartit la connexion dans le réseau local." },
    { id: "q3", q: "Une adresse IP…", choices: ["Identifie un appareil sur un réseau", "Est un mot de passe", "Est une extension de fichier", "Est un navigateur"], answer: 0, explain: "C'est comme une adresse postale." },
    { id: "q4", q: "Google est…", choices: ["Un navigateur", "Un moteur de recherche", "Un système d'exploitation", "Un routeur"], answer: 1, explain: "Le navigateur s'appelle Chrome ; Google Search est un moteur." },
    { id: "q5", q: "À quoi sert le DNS ?", choices: ["Chiffrer la connexion", "Traduire un nom de domaine en adresse IP", "Bloquer les publicités", "Accélérer le Wi-Fi"], answer: 1, explain: "C'est l'annuaire d'Internet." },
    { id: "q6", q: "Dans https://site.com/cours, « /cours » est…", choices: ["Le protocole", "Le domaine", "Le chemin", "Le DNS"], answer: 2, explain: "C'est le chemin de la page sur le serveur." },
    { id: "q7", q: "Le code 404 signifie…", choices: ["Tout va bien", "Page introuvable", "Serveur chiffré", "Connexion lente"], answer: 1, explain: "La ressource demandée n'existe pas." },
    { id: "q8", q: "HTTPS garantit…", choices: ["Que le site est honnête", "Que la connexion est chiffrée", "Que le site est rapide", "Qu'il n'y a pas de pub"], answer: 1, explain: "Le cadenas ne dit rien sur l'honnêteté du site." },
    { id: "q9", q: "Dans le dialogue Web, ton navigateur est…", choices: ["Le serveur", "Le client", "Le DNS", "Le FAI"], answer: 1, explain: "Il envoie les requêtes." },
    { id: "q10", q: "Les cookies servent notamment à…", choices: ["Refroidir le PC", "Se souvenir de toi sur un site", "Augmenter la RAM", "Remplacer le DNS"], answer: 1, explain: "Connexion, panier, préférences… et parfois suivi publicitaire." },
  ],
};

export const s05: Week = {
  num: 5,
  code: "AZX-LOG-001",
  title: "Logique et algorithmes",
  month: 1,
  notions: "Problème, étapes, entrées/sorties, pseudo-code, conditions, répétitions et tests.",
  deliverable: "Écrire un pseudo-code clair avant de commencer à programmer.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Décomposer un problème",
      plan: "Décomposer un problème en petites étapes ; distinguer problème, solution et programme.",
      sections: [
        {
          title: "Problème, solution, programme",
          body: `- **Problème** : ce qu'on veut obtenir (« savoir si j'ai la moyenne »).
- **Solution / algorithme** : la suite d'étapes pour y arriver, écrite pour un humain.
- **Programme** : la traduction de l'algorithme dans un langage que la machine exécute.

**Décomposer**, c'est couper un gros problème en petits problèmes simples. « Préparer le thé » devient : faire chauffer l'eau, mettre le thé dans la tasse, verser l'eau, attendre, retirer le sachet.

Un **algorithme** doit être précis, dans un ordre défini, et se terminer.`,
        },
      ],
      keyPoints: ["Algorithme = étapes précises et ordonnées qui se terminent.", "Programme = algorithme traduit pour la machine."],
      exercises: [{ title: "Décomposer", steps: ["Décompose « recharger mon téléphone » en étapes.", "Décompose « envoyer un message à un ami » en au moins 6 étapes."] }],
    },
    {
      num: 2,
      title: "Entrées, traitements, sorties",
      plan: "Entrées, traitements, sorties ; écrire un algorithme pour préparer un sac de cours.",
      sections: [
        {
          title: "Le modèle appliqué aux algorithmes",
          body: `Avant d'écrire un algorithme, identifie :

- **Entrées** : ce dont j'ai besoin au départ (l'emploi du temps du jour).
- **Traitement** : ce que je fais avec (vérifier chaque matière, prendre les cahiers).
- **Sorties** : le résultat (un sac prêt).

**Exemple — préparer son sac :**
\`\`\`
ENTRÉE : emploi du temps du jour
POUR chaque matière du jour
    mettre le cahier de la matière dans le sac
FIN POUR
mettre la trousse dans le sac
SORTIE : sac prêt
\`\`\``,
        },
      ],
      keyPoints: ["Toujours identifier entrées, traitement, sorties avant d'écrire."],
      exercises: [{ title: "Algorithme du matin", steps: ["Écris entrées, traitement et sortie pour « préparer le petit-déjeuner ».", "Écris l'algorithme étape par étape."] }],
    },
    {
      num: 3,
      title: "Pseudo-code et ambiguïtés",
      plan: "Pseudo-code et instructions dans un ordre précis ; détecter les ambiguïtés.",
      sections: [
        {
          title: "Écrire comme un programmeur, en français",
          body: `Le **pseudo-code** est un langage intermédiaire : du français structuré, sans les règles strictes d'un vrai langage.

\`\`\`
LIRE prix
LIRE quantite
total ← prix × quantite
AFFICHER total
\`\`\`

\`←\` veut dire « reçoit la valeur ». \`total\` est une **variable** : une boîte nommée qui contient une valeur.

**Ambiguïtés :** « ajoute un peu de sel » est flou pour une machine. Combien ? Quand ? Une machine a besoin d'instructions exactes : « ajouter 2 g de sel après l'ébullition ». L'ordre compte aussi : afficher le total avant de le calculer est une erreur.`,
        },
      ],
      keyPoints: ["Pseudo-code = français structuré.", "Variable = boîte nommée.", "Une machine ne devine rien : pas d'ambiguïté."],
      exercises: [{ title: "Chasse aux ambiguïtés", steps: ["Trouve ce qui est flou : « Prends quelques œufs, cuis-les un moment, sers chaud. »", "Réécris-le sans ambiguïté."], correction: "Flou : « quelques », « un moment ». Version précise : « Prendre 2 œufs. Les cuire 8 minutes dans l'eau bouillante. Les servir immédiatement. »" }],
    },
    {
      num: 4,
      title: "Conditions SI / SINON",
      plan: "Conditions SI / SINON et décisions selon une situation.",
      sections: [
        {
          title: "Prendre une décision",
          body: `Une **condition** permet de faire une chose ou une autre selon une situation :

\`\`\`
LIRE note
SI note ≥ 10 ALORS
    AFFICHER "Admis"
SINON
    AFFICHER "Non admis"
FIN SI
\`\`\`

On peut enchaîner : SI … SINON SI … SINON. La condition est toujours une question à réponse **vrai** ou **faux** (note ≥ 10 ?).`,
        },
      ],
      keyPoints: ["Une condition est vraie ou fausse.", "SI … ALORS … SINON … FIN SI."],
      exercises: [{ title: "Décisions", steps: ["Écris un pseudo-code : SI il pleut ALORS prendre un parapluie SINON prendre une casquette.", "Écris un pseudo-code qui affiche « enfant » si âge < 13, « ado » si âge < 18, sinon « adulte »."], correction: "LIRE age / SI age < 13 ALORS AFFICHER \"enfant\" / SINON SI age < 18 ALORS AFFICHER \"ado\" / SINON AFFICHER \"adulte\" / FIN SI" }],
    },
    {
      num: 5,
      title: "Boucles et tests",
      plan: "Répétitions/boucles et tests sur des exemples simples ; corriger une étape erronée.",
      sections: [
        {
          title: "Répéter sans réécrire",
          body: `Une **boucle** répète des instructions :

\`\`\`
POUR i DE 1 À 5
    AFFICHER i
FIN POUR
\`\`\`

\`\`\`
TANT QUE le verre n'est pas plein
    verser un peu d'eau
FIN TANT QUE
\`\`\`

**Tester** un algorithme, c'est le dérouler à la main avec des valeurs, ligne par ligne, en notant les valeurs des variables. C'est ainsi qu'on trouve les erreurs. Attention à la **boucle infinie** : une condition TANT QUE qui ne devient jamais fausse.`,
        },
      ],
      keyPoints: ["POUR = nombre de tours connu ; TANT QUE = jusqu'à une condition.", "Dérouler à la main pour tester.", "Attention aux boucles infinies."],
      exercises: [{ title: "Trouver l'erreur", steps: ["Ce pseudo-code doit afficher 1 à 3. Trouve l'erreur : i ← 1 / TANT QUE i ≤ 3 / AFFICHER i / FIN TANT QUE"], correction: "i n'augmente jamais : boucle infinie. Il faut ajouter « i ← i + 1 » dans la boucle." }],
    },
    {
      num: 6,
      title: "Algorithme de moyenne",
      plan: "Écrire un algorithme de calcul de moyenne et expliquer chaque étape.",
      sections: [
        {
          title: "Exercice de synthèse",
          body: `\`\`\`
LIRE n                     // nombre de notes
somme ← 0
POUR i DE 1 À n
    LIRE note
    somme ← somme + note
FIN POUR
moyenne ← somme / n
AFFICHER moyenne
SI moyenne ≥ 10 ALORS AFFICHER "Moyenne atteinte"
\`\`\`

Explique chaque ligne avec tes mots dans ton carnet. Puis teste-le à la main avec les notes 12, 8 et 15 (résultat attendu : 11,67).

**Question piège :** que se passe-t-il si n = 0 ? (Division par zéro : il faudrait vérifier n > 0 d'abord.)`,
        },
      ],
      keyPoints: ["Initialiser la somme à 0.", "Penser aux cas limites (n = 0)."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Passe l'évaluation de la semaine 5, puis termine le projet du mois 1."] }],
    },
  ],
  quiz: [
    { id: "q1", q: "Un algorithme est…", choices: ["Un langage de programmation", "Une suite d'étapes précises qui résout un problème", "Un ordinateur", "Un fichier"], answer: 1, explain: "Il est ensuite traduit en programme." },
    { id: "q2", q: "« total ← prix × quantite » signifie…", choices: ["total est égal à prix", "total reçoit le résultat de prix × quantite", "on compare total et prix", "on affiche total"], answer: 1, explain: "← est l'affectation." },
    { id: "q3", q: "Une variable est…", choices: ["Une boîte nommée qui contient une valeur", "Une erreur", "Une boucle", "Un fichier .txt"], answer: 0, explain: "On peut changer sa valeur." },
    { id: "q4", q: "Une condition vaut toujours…", choices: ["Un nombre", "Vrai ou faux", "Un texte", "Zéro"], answer: 1, explain: "C'est une question à réponse oui/non." },
    { id: "q5", q: "Pour afficher les nombres de 1 à 100, on utilise…", choices: ["Une condition", "Une boucle", "Une variable seule", "Un DNS"], answer: 1, explain: "La boucle évite d'écrire 100 lignes." },
    { id: "q6", q: "Qu'est-ce qu'une boucle infinie ?", choices: ["Une boucle très rapide", "Une boucle dont la condition ne devient jamais fausse", "Une boucle POUR", "Une erreur de syntaxe"], answer: 1, explain: "Le programme ne s'arrête jamais." },
    { id: "q7", q: "Moyenne de 12, 8 et 15 ?", choices: ["11,67", "35", "12", "10"], answer: 0, explain: "35 / 3 ≈ 11,67." },
    { id: "q8", q: "Pourquoi initialiser somme à 0 ?", choices: ["Pour rien", "Pour partir d'une valeur connue avant d'additionner", "Pour faire une boucle infinie", "Pour afficher 0"], answer: 1, explain: "Sinon la valeur de départ serait inconnue." },
    { id: "q9", q: "« Ajoute un peu de sel » pose problème à une machine car…", choices: ["Le sel est interdit", "L'instruction est ambiguë", "Elle est trop courte", "Il manque une boucle"], answer: 1, explain: "La machine a besoin de quantités exactes." },
    { id: "q10", q: "Dérouler un algorithme à la main sert à…", choices: ["Le rendre plus rapide", "Le tester et trouver les erreurs", "Le traduire en anglais", "Le publier"], answer: 1, explain: "On suit les valeurs des variables ligne par ligne." },
  ],
};
