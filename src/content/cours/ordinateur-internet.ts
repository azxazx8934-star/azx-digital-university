import type { CourseExercise, CourseLink, CourseSection, LabChallenge, ProjectField, QuizItem, Skill } from "./types";

/** Cours pilote. Rédigé par Claude, à relire par Azx : il sert de modèle aux cours suivants. */
export const COURSE = {
  id: "c01",
  href: "/cours/ordinateur-internet",
  title: "Comment fonctionnent un ordinateur et Internet",
  source: "a-verifier" as const,
  intro: "Tu touches un lien dans WhatsApp. Deux secondes plus tard, une page s'affiche. Que s'est-il passé entre les deux ? À la fin de ce cours, tu sauras le raconter, le mesurer et réparer les pannes les plus simples.",
};

/** minutes : durée conseillée. Deux séances de 3 h, avec plus de 70 % de pratique. */
export const STEPS = [
  { num: 1, title: "Introduction animée", short: "Intro", minutes: 10, practice: false, day: 1 },
  { num: 2, title: "Explication pas à pas", short: "Cours", minutes: 50, practice: false, day: 1 },
  { num: 3, title: "Illustrations à manipuler", short: "Manipuler", minutes: 30, practice: true, day: 1 },
  { num: 4, title: "Démonstration sur ton appareil", short: "Démo", minutes: 40, practice: true, day: 1 },
  { num: 5, title: "Exercices progressifs", short: "Exercices", minutes: 50, practice: true, day: 1 },
  { num: 6, title: "Laboratoire", short: "Labo", minutes: 65, practice: true, day: 2 },
  { num: 7, title: "Ton professeur IA", short: "Professeur", minutes: 15, practice: false, day: 2 },
  { num: 8, title: "Évaluation corrigée", short: "Évaluation", minutes: 30, practice: true, day: 2 },
  { num: 9, title: "Projet concret", short: "Projet", minutes: 70, practice: true, day: 2 },
];

export const SKILLS: Record<Skill, { label: string; review: string }> = {
  ordinateur: { label: "Les pièces de l'ordinateur", review: "Relis les parties 1 et 4 du cours, puis touche chaque pièce de la machine à l'étape 3." },
  octets: { label: "Bits et octets", review: "Relis la partie 2, puis refais le jeu des huit interrupteurs à l'étape 3." },
  programme: { label: "Le processeur et les programmes", review: "Relis la partie 3, puis exécute un programme instruction par instruction au laboratoire." },
  reseau: { label: "Le voyage des paquets", review: "Relis les parties 5, 7 et 9, puis coupe des liens dans le mini-Internet du laboratoire." },
  web: { label: "Adresses, serveurs et sécurité", review: "Relis les parties 6 et 8, puis refais l'exercice « Remets le voyage dans l'ordre »." },
};

export const SECTIONS: CourseSection[] = [
  {
    id: "pieces",
    part: "L'ordinateur",
    title: "1. Quatre pièces qui travaillent ensemble",
    body: `Ton téléphone est un ordinateur. Ton PC aussi, et les serveurs de WhatsApp également. Tous ont les mêmes pièces principales.

| Pièce | Son travail | Comme dans une cuisine |
| Le **processeur** (CPU) | Il exécute les instructions, une par une, très vite. | Le cuisinier |
| La **mémoire vive** (RAM) | Elle garde ce qui sert maintenant. Elle s'efface quand on éteint. | Le plan de travail |
| Le **stockage** | Il garde les fichiers et les applications, même éteint. | Le placard |
| Les **entrées et sorties** | Écran, clavier, micro, haut-parleur, antenne. | La porte et le guichet |

Quand tu ouvres une photo, elle est copiée du stockage vers la mémoire vive. Le processeur la prépare, puis l'écran l'affiche.

**Pourquoi ne pas tout laisser dans le stockage ?** Parce qu'il est beaucoup plus lent que la mémoire vive. Le cuisinier ne court pas au placard à chaque grain de sel.`,
    remember: "Stockage = garder longtemps. Mémoire vive = travailler maintenant. Processeur = exécuter.",
  },
  {
    id: "octets",
    part: "L'ordinateur",
    title: "2. Tout devient des nombres : bits et octets",
    body: `Un circuit électronique reconnaît facilement deux états : le courant passe, ou il ne passe pas. On les note **1** et **0**. Un seul de ces chiffres s'appelle un **bit**.

Avec un bit, on ne peut dire que oui ou non. On les groupe donc par huit : c'est un **octet**. Dans un octet, chaque position a une valeur :

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |

On additionne les valeurs des positions qui portent un 1 : 8 + 4 + 1 = **13**. Un octet peut donc écrire tous les nombres de 0 à 255.

Et le reste ? On se met d'accord sur un code :
- **Le texte** : la lettre A porte le numéro 65, B le 66, et ainsi de suite.
- **Les couleurs** : trois octets, pour le rouge, le vert et le bleu.
- **Le son** : des milliers de mesures par seconde, chacune écrite comme un nombre.

**Attention au piège des vendeurs.** Un fichier se mesure en octets (Mo = million d'octets). Une connexion se mesure en **bits** par seconde (Mb/s). Il faut 8 bits pour faire un octet.`,
    remember: "1 octet = 8 bits = un nombre de 0 à 255. Le même nombre peut être une lettre, une couleur ou un son, selon le code choisi.",
  },
  {
    id: "processeur",
    part: "L'ordinateur",
    title: "3. Le processeur : une petite instruction à la fois",
    body: `Un **programme** est une liste d'instructions. Le processeur répète toujours le même cycle :

1. **Chercher** la prochaine instruction en mémoire.
2. **Comprendre** ce qu'elle demande.
3. **Exécuter**, puis passer à la suivante.

Chaque instruction est minuscule : mettre un nombre dans une case, additionner, comparer, sauter à une autre ligne. Voici un vrai programme pour le mini-ordinateur du laboratoire :

\`\`\`
METTRE A 7
METTRE B 5
AJOUTER A B
AFFICHER A
\`\`\`

A et B sont des **registres** : de petites cases à l'intérieur du processeur. Ce programme affiche 12.

La force d'un ordinateur n'est pas son intelligence, c'est sa **vitesse** : il exécute des milliards d'instructions par seconde. Une vidéo ou un jeu, c'est cela, répété sans arrêt.`,
    remember: "Chercher, comprendre, exécuter, recommencer. Le processeur ne devine rien : il suit ta liste.",
  },
  {
    id: "systeme",
    part: "L'ordinateur",
    title: "4. Le système d'exploitation, le chef de chantier",
    body: `Android, Windows, iOS et Linux sont des **systèmes d'exploitation**. Le système est le programme qui s'occupe de tous les autres :
- il partage le processeur et la mémoire entre les applications ;
- il range les fichiers dans le stockage ;
- il parle au matériel : écran, clavier, antenne, haut-parleur ;
- il demande ta permission quand une application veut ton micro ou tes contacts.

Quand trop d'applications sont ouvertes, la mémoire vive se remplit. Le système doit alors en fermer, ou se servir du stockage, plus lent. C'est une cause fréquente d'un appareil qui rame.`,
    remember: "Les applications demandent, le système d'exploitation organise et autorise.",
  },
  {
    id: "reseau",
    part: "Internet",
    title: "5. Internet, un réseau de réseaux",
    body: `**Internet** relie des milliers de réseaux : ceux des opérateurs, des entreprises, des universités. Ces réseaux sont reliés par des câbles, surtout des **fibres optiques**. Beaucoup passent au fond des océans. Les satellites servent aussi, mais la plus grande part des échanges entre continents passe par les câbles.

Aux carrefours, il y a des **routeurs**. Un routeur reçoit des données et les pousse vers le prochain carrefour, dans la bonne direction.

Depuis ton téléphone, seul le premier morceau se fait par radio : jusqu'à l'antenne ou jusqu'à la box Wi-Fi. Ensuite, presque tout passe par des câbles.

**Internet n'est pas le Web.** Internet, ce sont les routes. Le Web, ce sont les pages qui circulent dessus. Les courriels et les appels WhatsApp utilisent les mêmes routes, sans être des pages Web.`,
    remember: "Internet = les routes. Le Web = un des services qui roulent dessus.",
  },
  {
    id: "adresses",
    part: "Internet",
    title: "6. Les adresses IP et l'annuaire DNS",
    body: `Pour recevoir des données, chaque machine utilise une **adresse IP**, par exemple \`192.0.2.10\`. Les routeurs ne connaissent que ces adresses.

Toi, tu préfères retenir un **nom** comme \`exemple.com\`. Le **DNS** fait le lien entre les deux, comme les contacts de ton téléphone : tu cherches un nom, il te donne le numéro.

Ton appareil garde la réponse un moment en mémoire. Il n'a donc pas besoin de redemander à chaque page.

**Pour diagnostiquer une panne :** si l'annuaire DNS ne répond plus, les sites semblent tous en panne alors que la connexion marche encore.`,
    remember: "Le DNS transforme un nom facile à retenir en adresse IP utilisable par les routeurs.",
  },
  {
    id: "paquets",
    part: "Internet",
    title: "7. Le message voyage en morceaux : les paquets",
    body: `Une photo ne voyage pas d'un seul bloc. Elle est découpée en petits **paquets**. Chacun porte l'adresse de départ, l'adresse d'arrivée et un numéro d'ordre.

Pourquoi découper ?
- Plusieurs personnes peuvent partager le même câble.
- Si un morceau se perd, on ne renvoie que celui-là.
- Si une route est coupée, les paquets suivants peuvent en prendre une autre.

Deux façons d'envoyer :
- **TCP** numérote, vérifie et renvoie ce qui manque. Il sert quand tout doit arriver : fichier, message, paiement.
- **UDP** envoie sans vérifier. Il sert quand il vaut mieux aller vite : un appel vidéo, un jeu en direct. Un mot perdu dans un appel ne sert plus à rien une seconde après.`,
    remember: "Paquet = morceau numéroté et adressé. TCP vérifie et renvoie. UDP va vite et accepte des pertes.",
  },
  {
    id: "serveurs",
    part: "Internet",
    title: "8. Le client demande, le serveur répond",
    body: `Un **serveur** est un ordinateur qui attend des demandes et y répond. Ton navigateur est le **client**. Ils se parlent avec un langage commun, **HTTP** :

\`\`\`
Client  : donne-moi la page /accueil
Serveur : 200, la voici
\`\`\`

Le nombre est un **code de réponse** : \`200\` veut dire « tout va bien », \`404\` « page introuvable », \`500\` « erreur chez le serveur ».

Avec **HTTPS**, le contenu est **chiffré** : une personne qui écoute le réseau Wi-Fi ne peut pas lire ton mot de passe.

**Sécurité.** HTTPS protège le trajet, pas l'honnêteté du site. Un escroc peut aussi avoir une adresse en HTTPS. Avant de taper un mot de passe, lis le nom du site lettre par lettre.`,
    remember: "HTTPS protège le voyage. Il ne prouve pas que le site est honnête.",
  },
  {
    id: "vitesse",
    part: "Internet",
    title: "9. Débit et latence : deux vitesses différentes",
    body: `Quand Internet est lent, il y a deux explications possibles.
- Le **débit** est la quantité de données par seconde. C'est la largeur de la route. Il compte pour télécharger un gros fichier.
- La **latence** est le temps que met un petit message pour faire l'aller-retour. C'est la longueur de la route. Elle compte pour les appels, les jeux et l'ouverture des pages.

Une page demande souvent plusieurs allers-retours avant de s'afficher. Un serveur lointain peut donc sembler lent, même avec un bon débit.

**Calcul utile.** Un fichier de 10 Mo contient 80 millions de bits. Avec une connexion de 8 Mb/s, il faut au moins 80 ÷ 8 = **10 secondes**.`,
    remember: "Débit = combien par seconde. Latence = combien de temps pour un aller-retour.",
  },
];

/** Démonstration guidée : à faire sur un vrai appareil. */
export const DEMOS = [
  {
    title: "Trouve les pièces de ton appareil",
    phone: ["Ouvre **Paramètres**, puis **À propos du téléphone**. Cherche le processeur et la mémoire vive (RAM).", "Reviens en arrière et ouvre **Stockage**. Note la place totale et la place libre.", "Les noms des menus changent un peu selon la marque. La recherche en haut des paramètres t'aide."],
    pc: ["Sur Windows, appuie sur **Ctrl + Maj + Échap** : le Gestionnaire des tâches s'ouvre.", "Va dans **Performance**. Regarde Processeur, Mémoire et Disque.", "Ouvre un navigateur avec cinq onglets et regarde la courbe de la mémoire bouger."],
    see: "Tu vois les vraies pièces de la partie 1. Garde ces chiffres : ils serviront dans ton projet.",
  },
  {
    title: "Coupe Internet et observe",
    phone: ["Active le **mode avion**.", "Ouvre un site que tu n'as jamais visité : rien ne vient.", "Ouvre ensuite cette application : elle marche, car elle est enregistrée sur ton téléphone.", "Désactive le mode avion."],
    pc: ["Coupe le Wi-Fi.", "Essaie un site jamais visité, puis cette application.", "Rétablis le Wi-Fi."],
    see: "Tu distingues ce qui est **sur ton appareil** (stockage) et ce qui est **sur un serveur**.",
  },
  {
    title: "Interroge l'annuaire DNS",
    phone: ["Cette démonstration demande un PC. Sur téléphone, lis les étapes et passe à la mesure en dessous."],
    pc: ["Dans le menu Démarrer, tape `cmd` et ouvre **Invite de commandes**.", "Écris `nslookup example.com` et appuie sur Entrée : tu obtiens une ou plusieurs adresses IP.", "Écris `ping example.com` : chaque ligne donne un temps d'aller-retour en millisecondes.", "Écris `tracert example.com` : chaque ligne est un routeur traversé. Des étoiles veulent seulement dire que ce routeur ne répond pas."],
    see: "Tu vois l'annuaire (partie 6), la latence (partie 9) et les carrefours (partie 5) pour de vrai.",
  },
];

export const EXERCISES: CourseExercise[] = [
  {
    id: "e1",
    level: 1,
    kind: "choix",
    title: "Le trajet d'une photo",
    q: "Tu ouvres une photo déjà enregistrée dans ton téléphone. Quel trajet suit-elle ?",
    choices: [
      { text: "Mémoire vive → stockage → écran", why: "C'est l'inverse au départ : une photo enregistrée se trouve d'abord dans le stockage, le placard." },
      { text: "Stockage → mémoire vive → écran", why: "Oui. On la sort du placard, on la pose sur le plan de travail, puis on la montre." },
      { text: "Internet → processeur → stockage", why: "La photo est déjà dans le téléphone : Internet n'est pas nécessaire. Essaie en mode avion." },
    ],
    answer: 1,
    hints: ["Où se trouvent les fichiers quand le téléphone est éteint ?", "Pense à la cuisine : placard, plan de travail, guichet.", "Le départ est le stockage et l'arrivée est l'écran."],
    solution: "Stockage → mémoire vive → écran. Le processeur dirige ce trajet et prépare l'image.",
  },
  {
    id: "e2",
    level: 1,
    kind: "choix",
    title: "La batterie se vide",
    q: "Tu écris un long texte sans l'enregistrer et l'appareil s'éteint d'un coup. Pourquoi le texte peut-il être perdu ?",
    choices: [
      { text: "Il était seulement dans la mémoire vive", why: "Oui. La mémoire vive s'efface sans courant. Certaines applications enregistrent toutes seules pour l'éviter." },
      { text: "Le processeur l'a supprimé", why: "Le processeur ne supprime rien sans instruction. Le texte a disparu parce que la mémoire qui le gardait n'avait plus de courant." },
      { text: "Le stockage s'efface quand on éteint", why: "Non : si c'était vrai, tu perdrais tes photos chaque nuit. C'est l'autre mémoire qui s'efface." },
    ],
    answer: 0,
    hints: ["Quelle mémoire a besoin de courant ?", "Tes photos sont toujours là après un redémarrage. Et le reste ?", "« Enregistrer » veut dire copier vers le stockage."],
    solution: "Avant l'enregistrement, le texte n'existe que dans la mémoire vive, qui s'efface sans courant.",
  },
  {
    id: "e3",
    level: 2,
    kind: "nombre",
    title: "Lis un octet",
    q: "Quel nombre écrit l'octet 00010110 ?",
    answer: 22,
    mistakes: {
      "104": "Tu as lu l'octet à l'envers. La position la plus à droite vaut 1, pas 128.",
      "3": "Tu as compté les 1. Il faut additionner la valeur de leur position.",
      "10110": "C'est l'écriture en bits. Additionne la valeur de chaque position qui porte un 1.",
      "11": "Tu as décalé d'une position : la dernière case, à droite, porte un 0 et vaut 1.",
      "44": "Tu as décalé d'une position : la case la plus à droite vaut 1, pas 2.",
    },
    hints: ["Écris 128, 64, 32, 16, 8, 4, 2, 1 au-dessus des huit chiffres.", "Les 1 sont sous 16, sous 4 et sous 2."],
    solution: "16 + 4 + 2 = 22.",
  },
  {
    id: "e4",
    level: 2,
    kind: "nombre",
    title: "Le piège de l'opérateur",
    q: "Ta connexion fait 8 Mb/s (mégabits par seconde). Combien de secondes faut-il, au minimum, pour recevoir une photo de 4 Mo (mégaoctets) ?",
    answer: 4,
    unit: "secondes",
    mistakes: {
      "0.5": "Tu as divisé des octets par des bits. Transforme d'abord la photo en bits : 1 octet = 8 bits.",
      "2": "Tu as divisé 8 par 4. Il faut diviser la taille par le débit, après avoir tout mis en bits.",
      "32": "Tu as trouvé la taille en mégabits : bravo. Il reste à la diviser par le débit.",
    },
    hints: ["Le grand O veut dire octet, le petit b veut dire bit.", "4 Mo font 4 × 8 = 32 mégabits."],
    solution: "4 Mo = 32 Mb, puis 32 ÷ 8 = 4 secondes. En vrai, c'est un peu plus long.",
  },
  {
    id: "e5",
    level: 3,
    kind: "ordre",
    title: "Remets le voyage dans l'ordre",
    q: "Tu tapes l'adresse d'un site que tu n'as jamais visité. Range les étapes, de la première à la dernière.",
    items: ["Le navigateur lit le nom du site", "Le DNS donne l'adresse IP", "Le navigateur se connecte au serveur", "Le navigateur demande la page", "Le serveur envoie la page en paquets", "Le navigateur assemble et affiche la page"],
    hints: ["On ne peut pas appeler quelqu'un sans son numéro : qui donne le numéro ?"],
    solution: "Nom, DNS, connexion, demande, paquets, affichage.",
  },
  {
    id: "e6",
    level: 3,
    kind: "nombre",
    title: "Compte les paquets",
    q: "Un message de 100 caractères est découpé en paquets de 8 caractères au maximum. Combien de paquets partent ?",
    answer: 13,
    unit: "paquets",
    mistakes: {
      "12": "Douze paquets portent 96 caractères. Il en reste 4 qui doivent partir aussi.",
      "12.5": "Le calcul est bon, mais un demi-paquet n'existe pas. Que fais-tu des derniers caractères ?",
      "800": "Tu as multiplié. On cherche combien de fois 8 entre dans 100.",
    },
    hints: ["100 ÷ 8 ne tombe pas juste : le reste doit voyager aussi."],
    solution: "100 ÷ 8 = 12,5. Il faut donc 13 paquets, et le dernier n'est rempli qu'à moitié.",
  },
  {
    id: "e7",
    level: 4,
    kind: "choix",
    title: "Panne chez un client",
    q: "Au bureau d'un client, WhatsApp fonctionne sur le Wi-Fi. Pourtant, aucun nouveau site ne s'ouvre, et le navigateur écrit « adresse introuvable ». Que vérifies-tu en premier ?",
    choices: [
      { text: "Le câble de l'écran", why: "L'écran affiche bien le message d'erreur : il fonctionne. La panne est dans le réseau." },
      { text: "Le débit de la connexion", why: "Un débit faible rend les pages lentes. Il ne provoque pas « adresse introuvable »." },
      { text: "La place libre dans le stockage", why: "Un stockage plein gêne l'appareil, mais n'empêche pas de trouver l'adresse d'un site." },
      { text: "Le DNS", why: "Oui. La connexion marche, puisque WhatsApp passe. C'est l'annuaire qui ne traduit plus les noms." },
    ],
    answer: 3,
    hints: [],
    solution: "Le DNS. On peut essayer un autre réseau, redémarrer la box, puis vérifier le réglage DNS.",
  },
  {
    id: "e8",
    level: 4,
    kind: "nombre",
    title: "Pourquoi cette page est lente",
    q: "Un serveur lointain est à 120 ms pour un aller simple. La page demande 3 allers-retours, l'un après l'autre. Combien de millisecondes de voyage au total ?",
    answer: 720,
    unit: "ms",
    mistakes: {
      "360": "Tu as compté 3 allers simples. Un aller-retour, c'est deux fois 120 ms.",
      "240": "C'est la durée d'un seul aller-retour. Il y en a trois.",
      "120": "C'est un aller simple. Il faut le retour, et trois fois.",
    },
    hints: [],
    solution: "Un aller-retour dure 2 × 120 = 240 ms. Trois allers-retours durent 3 × 240 = 720 ms, même avec un énorme débit.",
  },
];

export const CHALLENGES: LabChallenge[] = [
  {
    id: "d1",
    title: "Additionne",
    goal: "Affiche 12 en additionnant 7 et 5. Le programme est écrit : exécute-le pas à pas et regarde les cases changer.",
    start: "# 7 + 5\nMETTRE A 7\nMETTRE B 5\nAJOUTER A B\nAFFICHER A\nSTOP",
    expected: [12],
    mustUse: ["AJOUTER"],
    success: "Tu viens de voir le cycle du processeur : chercher, comprendre, exécuter.",
  },
  {
    id: "d2",
    title: "Range en mémoire",
    goal: "Mets 9 dans A, écris-le dans la case 3, remplace A par 0, puis relis la case 3 dans B et affiche B.",
    start: "METTRE A 9\n# à toi : ECRIRE, METTRE, LIRE, AFFICHER\n",
    expected: [9],
    mustUse: ["ECRIRE", "LIRE"],
    success: "Le registre A a été effacé, mais la mémoire a gardé la valeur. C'est son rôle.",
  },
  {
    id: "d3",
    title: "Compte à rebours",
    goal: "Affiche 5, 4, 3, 2, 1, 0 avec une boucle : une étiquette, SI_ZERO et ALLER.",
    start: "METTRE A 5\ndebut:\nAFFICHER A\n# si A vaut 0, va à fin\n# enlève 1 à A\n# retourne à debut\nfin:\nSTOP",
    expected: [5, 4, 3, 2, 1, 0],
    mustUse: ["ALLER", "SI_ZERO", "ENLEVER"],
    success: "Tu as écrit une boucle et une condition : la base de tous les langages de programmation.",
  },
  {
    id: "d4",
    title: "Invente la multiplication",
    goal: "Ce processeur ne sait pas multiplier. Affiche 6 × 7 en ajoutant 6, sept fois, avec une boucle.",
    start: "METTRE A 0\nMETTRE B 7\n",
    expected: [42],
    mustUse: ["AJOUTER", "ALLER", "SI_ZERO"],
    success: "Une grande opération devient plusieurs petites : c'est ça, programmer.",
  },
];

export const FREE_PROGRAM = "# Essaie : que donne 250 + 10 dans un octet ?\nMETTRE A 250\nAJOUTER A 10\nAFFICHER A\nSTOP";

export const INSTRUCTIONS = [
  ["METTRE A 5", "met le nombre 5 dans A (ou B)"],
  ["AJOUTER A B", "A devient A + B (ou A + un nombre)"],
  ["ENLEVER A 1", "A devient A − 1"],
  ["ECRIRE A 3", "copie A dans la case 3 de la mémoire"],
  ["LIRE A 3", "copie la case 3 dans A"],
  ["AFFICHER A", "envoie A à l'écran"],
  ["debut:", "une étiquette, pour revenir à cette ligne"],
  ["ALLER debut", "saute à l'étiquette"],
  ["SI_ZERO A fin", "saute à fin si A vaut 0"],
  ["STOP", "termine le programme"],
];

export const PASS = 9;

export const QUIZ: QuizItem[] = [
  {
    id: "q1", skill: "ordinateur", q: "Un PC devient très lent quand vingt onglets sont ouverts. Quelle pièce est sans doute remplie ?",
    choices: [
      { text: "L'écran", why: "L'écran ne garde rien. Il montre seulement le résultat." },
      { text: "La mémoire vive", why: "Oui : chaque onglet ouvert occupe de la mémoire vive." },
      { text: "Le clavier", why: "Le clavier est une entrée. Il ne garde pas les onglets." },
      { text: "L'adresse IP", why: "Une adresse IP identifie la machine sur le réseau. Ce n'est pas une pièce." },
    ], answer: 1,
  },
  {
    id: "q2", skill: "ordinateur", q: "Quel est le rôle du système d'exploitation ?",
    choices: [
      { text: "Partager le matériel entre les applications", why: "Oui : il organise le processeur, la mémoire, les fichiers et les permissions." },
      { text: "Fournir la connexion Internet", why: "C'est le rôle de ton opérateur. Le système sait seulement utiliser l'antenne." },
      { text: "Garder les fichiers quand l'appareil est éteint", why: "C'est le stockage qui garde. Le système range et retrouve." },
      { text: "Dessiner les pages Web", why: "C'est le travail du navigateur, qui est une application." },
    ], answer: 0,
  },
  {
    id: "q3", skill: "octets", q: "Quel est le plus grand nombre que peut écrire un octet ?",
    choices: [
      { text: "8", why: "8 est le nombre de bits dans l'octet, pas la plus grande valeur." },
      { text: "128", why: "128 est la valeur de la première position. Il faut ajouter toutes les autres." },
      { text: "256", why: "Il y a bien 256 valeurs possibles, mais la première est 0. La dernière est donc 255." },
      { text: "255", why: "Oui : 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255." },
    ], answer: 3,
  },
  {
    id: "q4", skill: "octets", q: "Que vaut l'octet 00001010 ?",
    choices: [
      { text: "2", why: "Tu as compté les 1. Additionne plutôt la valeur de leur position." },
      { text: "80", why: "Tu as lu à l'envers : la position de droite vaut 1." },
      { text: "10", why: "Oui : 8 + 2 = 10." },
      { text: "1010", why: "C'est l'écriture en bits. Il faut additionner 8 et 2." },
    ], answer: 2,
  },
  {
    id: "q5", skill: "octets", q: "Un opérateur annonce 16 Mb/s. Combien de mégaoctets peux-tu recevoir au maximum en une seconde ?",
    choices: [
      { text: "2 Mo", why: "Oui : 16 mégabits ÷ 8 = 2 mégaoctets." },
      { text: "16 Mo", why: "Tu as confondu bit et octet. Il faut diviser par 8." },
      { text: "128 Mo", why: "Tu as multiplié par 8. Un octet est plus gros qu'un bit : il y en a donc moins." },
    ], answer: 0,
  },
  {
    id: "q6", skill: "programme", q: "Dans quel ordre travaille le processeur ?",
    choices: [
      { text: "Exécuter, chercher, comprendre", why: "Il ne peut pas exécuter une instruction qu'il n'a pas encore cherchée." },
      { text: "Chercher, comprendre, exécuter", why: "Oui, et il recommence avec l'instruction suivante." },
      { text: "Comprendre, exécuter, chercher", why: "Avant de comprendre, il faut avoir l'instruction : il doit d'abord la chercher." },
    ], answer: 1,
  },
  {
    id: "q7", skill: "programme", q: "Qu'affiche ce programme ?  METTRE A 4 · ENLEVER A 1 · AJOUTER A 2 · AFFICHER A",
    choices: [
      { text: "4", why: "C'est la valeur de départ. Deux instructions l'ont changée ensuite." },
      { text: "3", why: "Tu t'es arrêté après ENLEVER. Il reste AJOUTER A 2." },
      { text: "5", why: "Oui : 4 − 1 = 3, puis 3 + 2 = 5." },
      { text: "7", why: "Tu as tout additionné. ENLEVER fait une soustraction." },
    ], answer: 2,
  },
  {
    id: "q8", skill: "reseau", q: "Un câble est coupé entre deux routeurs. Que deviennent les paquets suivants ?",
    choices: [
      { text: "Ils prennent une autre route, s'il en existe une", why: "Oui : c'est la grande force d'un réseau de réseaux." },
      { text: "Internet s'arrête partout", why: "Non : il n'y a pas de centre unique. Seules les machines sans autre route sont isolées." },
      { text: "Ils attendent dans ton téléphone la réparation du câble", why: "Les routeurs changent de chemin tout seuls quand ils le peuvent." },
    ], answer: 0,
  },
  {
    id: "q9", skill: "reseau", q: "Pourquoi un appel vidéo utilise-t-il souvent UDP ?",
    choices: [
      { text: "Parce qu'UDP chiffre mieux", why: "UDP ne chiffre pas par lui-même. Le chiffrement est ajouté à part." },
      { text: "Parce qu'UDP renvoie chaque paquet perdu", why: "C'est TCP qui renvoie. UDP continue sans attendre." },
      { text: "Parce qu'une image en retard ne sert plus à rien", why: "Oui : mieux vaut un petit défaut d'image qu'un appel qui se bloque." },
    ], answer: 2,
  },
  {
    id: "q10", skill: "reseau", q: "Ta connexion a un gros débit, mais tes appels ont beaucoup de retard. Quelle mesure est mauvaise ?",
    choices: [
      { text: "Le stockage", why: "Le stockage garde les fichiers. Il ne change pas le temps de trajet." },
      { text: "La latence", why: "Oui : la latence est le temps d'aller-retour. Elle ne dépend pas de la largeur de la route." },
      { text: "Le nombre de bits dans un octet", why: "Il y en a toujours 8. Ce n'est pas une mesure de la connexion." },
    ], answer: 1,
  },
  {
    id: "q11", skill: "web", q: "À quoi sert le DNS ?",
    choices: [
      { text: "À chiffrer les mots de passe", why: "C'est HTTPS qui chiffre le trajet." },
      { text: "À stocker les pages des sites", why: "Les pages sont sur les serveurs. Le DNS dit seulement où les trouver." },
      { text: "À accélérer le processeur", why: "Le DNS est un service du réseau. Il ne touche pas au processeur." },
      { text: "À trouver l'adresse IP d'un nom de site", why: "Oui : c'est l'annuaire d'Internet." },
    ], answer: 3,
  },
  {
    id: "q12", skill: "web", q: "Un message te demande ton code sur « https://banque-niger-verif.example ». L'adresse commence par https. Que peux-tu conclure ?",
    choices: [
      { text: "Le site est officiel", why: "Dangereux : un escroc peut aussi obtenir HTTPS. Vérifie toujours le nom exact du site." },
      { text: "Le trajet est chiffré, mais le site peut être faux", why: "Oui. N'entre pas ton code. Ouvre l'application officielle ou appelle ta banque au numéro que tu connais déjà." },
      { text: "Le site ne contient pas de virus", why: "HTTPS ne dit rien sur le contenu du site." },
    ], answer: 1,
  },
];

export const PROJECT = {
  title: "La fiche diagnostic d'un appareil",
  brief: "Choisis un appareil réel : le tien, celui d'un proche ou d'un commerçant qui est d'accord. Fais son bilan en une page, avec des mots que tout le monde comprend. C'est un premier document que tu pourras montrer comme exemple de ton travail.",
  privacy: "N'écris ici ni mot de passe, ni code, ni numéro de téléphone.",
  fields: [
    { id: "appareil", label: "Appareil et système", help: "Exemple : téléphone Android 14, marque et modèle." },
    { id: "processeur", label: "Processeur et mémoire vive", help: "Exemple : 8 cœurs, 4 Go de RAM." },
    { id: "stockage", label: "Stockage total et place libre", help: "Exemple : 64 Go, dont 5 Go libres." },
    { id: "connexion", label: "Connexion et latence mesurée", help: "Exemple : 4G, environ 180 ms avec la mesure de l'étape 4." },
    { id: "probleme", label: "Problème observé", help: "Une phrase précise. Exemple : les photos ne s'enregistrent plus." },
    { id: "cause", label: "Cause probable, et ta preuve", help: "Relie le problème à une pièce ou à une étape du réseau, avec un chiffre relevé.", long: true },
    { id: "conseils", label: "Trois conseils, du moins cher au plus cher", help: "Commence par ce qui est gratuit : libérer de la place, redémarrer, changer de réseau.", long: true },
    { id: "client", label: "Explication en cinq phrases pour un client", help: "Aucun mot technique sans explication.", long: true },
  ] satisfies ProjectField[],
  criteria: [
    "J'ai relevé les chiffres moi-même, sans les deviner.",
    "Ma cause s'appuie sur une preuve, pas sur une impression.",
    "Mon premier conseil est gratuit.",
    "Une personne qui ne connaît rien en informatique a compris mon explication.",
    "Je peux raconter le voyage d'une page Web sans regarder mes notes.",
  ],
};

/** Chaque page a été ouverte le 30/12/2026. Les vidéos n'ont pas pu être visionnées en entier par Claude. */
export const LINKS: CourseLink[] = [
  { title: "Le fonctionnement du processeur, en 6 minutes", from: "YouTube, chaîne Frenerth", url: "https://www.youtube.com/watch?v=bzSRdqW9INc", lang: "fr", kind: "vidéo", why: "Le plus simple pour commencer. À regarder après la partie 3." },
  { title: "Comment fonctionne Internet ?", from: "Kezako, sur Canal-U (vidéos des universités françaises)", url: "https://www.canal-u.tv/chaines/canal-unisciel/kezako-comment-fonctionne-internet", lang: "fr", kind: "vidéo", why: "Un épisode de la série scientifique Kezako. À regarder après la partie 7." },
  { title: "Comment fonctionne le Web", from: "MDN, la documentation de référence du Web", url: "https://developer.mozilla.org/fr/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works", lang: "fr", kind: "lecture", why: "Reprend DNS, paquets et HTTP. Utile avant d'apprendre le HTML." },
  { title: "Comment fonctionne Internet ?", from: "Cloudflare", url: "https://www.cloudflare.com/fr-fr/learning/network-layer/how-does-the-internet-work/", lang: "fr", kind: "lecture", why: "Un deuxième point de vue sur les paquets et les routeurs." },
  { title: "Pourquoi et comment le monde devient numérique", from: "Collège de France, Gérard Berry", url: "https://www.college-de-france.fr/fr/agenda/lecon-inaugurale/pourquoi-et-comment-le-monde-devient-numerique/pourquoi-et-comment-le-monde-devient-numerique", lang: "fr", kind: "vidéo", why: "Une grande conférence d'environ une heure, pour prendre de la hauteur. À garder pour la fin." },
  { title: "Understanding Technology, semaine 1 : Hardware", from: "Harvard, CS50", url: "https://cs50.harvard.edu/technology/weeks/1/", lang: "en", kind: "vidéo", why: "Le matériel, pour grands débutants. Cours archivé depuis 2024, toujours lisible. Sous-titres en anglais." },
  { title: "Understanding Technology, semaine 2 : Internet", from: "Harvard, CS50", url: "https://cs50.harvard.edu/technology/weeks/2/", lang: "en", kind: "vidéo", why: "Le même programme que nos parties 5 à 9. Sous-titres en anglais." },
  { title: "CS50x 2026, cours 0 : notes", from: "Harvard, CS50", url: "https://cs50.harvard.edu/x/2026/notes/0/", lang: "en", kind: "lecture", why: "Bits, octets, texte et couleurs, puis les premiers algorithmes." },
  { title: "Introduction to CS and Programming Using Python, cours 1", from: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/resources/6100l-lecture-1-version-2_mp4/", lang: "en", kind: "vidéo", why: "Pour débutants complets. Garde-le pour le moment où tu commenceras Python." },
];

export const stepKey = (n: number) => `${COURSE.id}-etape-${n}`;
export const exerciseKey = (id: string) => `${COURSE.id}-ex-${id}`;
export const challengeKey = (id: string) => `${COURSE.id}-defi-${id}`;
export const criterionKey = (i: number) => `${COURSE.id}-critere-${i + 1}`;
export const fieldKey = (id: string) => `${COURSE.id}-projet-${id}`;
export const COURSE_QUIZ = `${COURSE.id}-quiz`;
