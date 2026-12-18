import type { Week } from "../types";

/** Semaines 10 à 12 (JavaScript). Programme du PDF ; explications rédigées par Claude, à vérifier. */

const mdnJs = { title: "JavaScript — guide de référence MDN", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", lang: "en" as const };
const fccJs = { title: "freeCodeCamp — cours JavaScript débutant et exercices", url: "https://www.freecodecamp.org/news/full-javascript-course-for-beginners/", lang: "en" as const };

export const s10: Week = {
  num: 10,
  code: "AZX-JS-301",
  title: "Premiers pas en JavaScript",
  month: 3,
  notions: "Rôle de JS, console, variables, const/let, chaînes, nombres, booléens et opérateurs.",
  deliverable: "Écrire et comprendre de petits scripts JavaScript.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Rôle de JavaScript et console",
      plan: "Rôle de JavaScript et différence avec HTML/CSS ; console du navigateur.",
      sections: [
        {
          title: "Le langage qui fait réagir la page",
          body: `- **HTML** : la structure (le squelette).
- **CSS** : l'apparence (les vêtements).
- **JavaScript** : le comportement (les muscles). C'est un vrai **langage de programmation** : variables, conditions, boucles, calculs.

La **console** (F12 > Console) permet de taper du JavaScript directement :

\`\`\`
console.log("Bonjour AZX");
2 + 3
\`\`\`

Pour relier un fichier à ta page, juste avant \`</body>\` :
\`\`\`
<script src="script.js"></script>
\`\`\``,
        },
      ],
      keyPoints: ["HTML structure, CSS apparence, JS comportement.", "F12 > Console pour tester.", "<script src> avant </body>."],
      exercises: [{ title: "Premier script", steps: ["Crée script.js avec console.log(\"Le script fonctionne\");", "Relie-le à index.html et vérifie le message dans la console."] }],
      videos: [fccJs],
    },
    {
      num: 2,
      title: "Variables : let et const",
      plan: "Instructions, commentaires, variables et différence entre let et const.",
      sections: [
        {
          title: "Ranger des valeurs",
          body: `\`\`\`
// commentaire sur une ligne
/* commentaire
   sur plusieurs lignes */

const nom = "Azx";      // ne sera pas réassignée
let score = 0;          // va changer
score = score + 10;     // OK
// nom = "Autre";       // ERREUR : const ne se réassigne pas
\`\`\`

- Une **instruction** se termine par \`;\`.
- **const** par défaut ; **let** seulement si la valeur doit changer. N'utilise pas l'ancien \`var\`.
- Noms clairs en camelCase : \`nombreDeTaches\`, \`prixTotal\`.`,
        },
      ],
      keyPoints: ["const par défaut, let si la valeur change.", "Pas de var.", "Noms clairs en camelCase."],
      exercises: [{ title: "Variables", steps: ["Crée const prenom, let age et let ville.", "Affiche-les avec console.log.", "Modifie age, puis essaie de modifier prenom : lis le message d'erreur."] }],
    },
    {
      num: 3,
      title: "Les types de base",
      plan: "Types primitifs : string, number, boolean, undefined et null (première approche).",
      sections: [
        {
          title: "Chaque valeur a un type",
          body: `\`\`\`
const texte = "Bonjour";   // string (chaîne de caractères)
const nombre = 42;          // number (entier ou décimal : 3.14)
const actif = true;         // boolean (true ou false)
let inconnu;                // undefined (pas encore de valeur)
const vide = null;          // null (vide volontairement)

console.log(typeof texte);  // "string"
\`\`\`

\`typeof\` indique le type. Attention : \`"5"\` (texte) et \`5\` (nombre) ne sont pas la même chose.`,
        },
      ],
      keyPoints: ["string, number, boolean, undefined, null.", "typeof donne le type.", "\"5\" ≠ 5."],
      exercises: [{ title: "Deviner le type", steps: ["Devine puis vérifie avec typeof : \"12\", 12, false, undefined, 3.5, \"true\"."], correction: "string, number, boolean, undefined, number, string." }],
    },
    {
      num: 4,
      title: "Opérateurs et conversions",
      plan: "Opérateurs arithmétiques, concaténation, comparaison et conversion simple.",
      sections: [
        {
          title: "Calculer et assembler",
          body: `\`\`\`
10 + 3   // 13
10 - 3   // 7
10 * 3   // 30
10 / 4   // 2.5
10 % 3   // 1 (reste de la division)

"Bon" + "jour"         // "Bonjour" (concaténation)
"Score : " + 10        // "Score : 10"
\`Bonjour \${nom} !\`     // gabarit avec \` et \${}

"5" + 2   // "52"  ← piège : le texte gagne
Number("5") + 2  // 7
String(42)       // "42"

5 === 5     // true  (égalité stricte : même valeur ET même type)
"5" === 5   // false
\`\`\`

Utilise toujours \`===\` et \`!==\`, jamais \`==\`.`,
        },
      ],
      keyPoints: ["% = reste.", "\"5\" + 2 = \"52\" : convertir avec Number().", "Toujours === et !==."],
      exercises: [{ title: "Pièges", steps: ["Calcule dans la console : \"10\" + 5, \"10\" - 5, Number(\"10\") + 5.", "Explique chaque résultat."], correction: "\"105\" (concaténation), 5 (le - force la conversion en nombre), 15. Mieux vaut toujours convertir explicitement." }],
    },
    {
      num: 5,
      title: "console.log et erreurs",
      plan: "Afficher des résultats avec console.log ; lire et corriger des erreurs simples.",
      sections: [
        {
          title: "Lire un message d'erreur",
          body: `Une erreur n'est pas un échec : c'est une indication. Elle dit **quoi** et **où** (fichier et ligne).

- \`ReferenceError: prix is not defined\` : variable inexistante ou mal orthographiée.
- \`SyntaxError: Unexpected token\` : faute de frappe (parenthèse, guillemet, accolade oubliée).
- \`TypeError: Assignment to constant variable\` : tentative de modifier une const.

**Méthode :** lis le message, va à la ligne indiquée, corrige **une seule chose**, recharge. Utilise \`console.log(variable)\` pour vérifier les valeurs à chaque étape.`,
        },
      ],
      keyPoints: ["Une erreur indique quoi et où.", "Corriger une chose à la fois.", "console.log pour suivre les valeurs."],
      exercises: [{ title: "Corriger", steps: ["Trouve les 3 erreurs : const total = 10 / let tva = 0.18; / console.log(Total * tva"], correction: "Il manque ; (facultatif mais conseillé) après 10, Total doit être total (majuscule), et il manque la parenthèse fermante." }],
    },
    {
      num: 6,
      title: "Calculatrice en console",
      plan: "Petits exercices : calculatrice simple en console et message personnalisé.",
      sections: [
        {
          title: "Mini-exercices",
          body: `\`\`\`
const a = 12;
const b = 4;
console.log("Addition :", a + b);
console.log("Soustraction :", a - b);
console.log("Multiplication :", a * b);
console.log("Division :", a / b);

const prenom = "Azx";
const heures = 2;
console.log(\`Salut \${prenom}, aujourd'hui tu étudies \${heures} h.\`);
\`\`\`

Variante : calcule le prix total d'achats (prix × quantité) et le temps d'étude total de la semaine (2 h × 6 jours).`,
        },
      ],
      keyPoints: ["Les gabarits `${}` rendent les messages lisibles."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Fais la calculatrice et la variante, puis passe l'évaluation de la semaine 10."] }],
      videos: [mdnJs],
    },
  ],
  quiz: [
    { id: "q1", q: "JavaScript sert à…", choices: ["Structurer la page", "Styliser la page", "Donner un comportement à la page", "Héberger la page"], answer: 2, explain: "HTML structure, CSS stylise, JS fait agir." },
    { id: "q2", q: "Où voir les console.log ?", choices: ["Dans la page", "Dans la console des outils de développement (F12)", "Dans le fichier HTML", "Nulle part"], answer: 1, explain: "Onglet Console." },
    { id: "q3", q: "Quelle variable peut être réassignée ?", choices: ["const", "let", "Les deux", "Aucune"], answer: 1, explain: "const ne peut pas être réassignée." },
    { id: "q4", q: "typeof \"42\" donne…", choices: ["number", "string", "boolean", "undefined"], answer: 1, explain: "Entre guillemets, c'est du texte." },
    { id: "q5", q: "\"5\" + 2 donne…", choices: ["7", "\"52\"", "Erreur", "52 en nombre"], answer: 1, explain: "Le + avec un texte concatène." },
    { id: "q6", q: "10 % 3 donne…", choices: ["3", "1", "0.3", "30"], answer: 1, explain: "% est le reste de la division." },
    { id: "q7", q: "\"5\" === 5 donne…", choices: ["true", "false", "Erreur", "undefined"], answer: 1, explain: "=== compare aussi le type." },
    { id: "q8", q: "Une variable déclarée sans valeur vaut…", choices: ["null", "0", "undefined", "\"\""], answer: 2, explain: "undefined = pas encore de valeur." },
    { id: "q9", q: "ReferenceError: x is not defined signifie…", choices: ["Faute de syntaxe", "La variable x n'existe pas (ou est mal écrite)", "x est une const", "Le fichier est absent"], answer: 1, explain: "Vérifie l'orthographe et la déclaration." },
    { id: "q10", q: "Comment écrire un gabarit avec une variable ?", choices: ["\"Salut ${nom}\"", "`Salut ${nom}`", "'Salut ${nom}'", "Salut + nom"], answer: 1, explain: "Les accents graves (backticks) permettent ${}." },
  ],
};

export const s11: Week = {
  num: 11,
  code: "AZX-JS-302",
  title: "Logique de programmation",
  month: 3,
  notions: "Comparaisons, conditions, boucles, tableaux, fonctions, paramètres et valeurs retournées.",
  deliverable: "Combiner conditions, boucles, fonctions et tableaux.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Comparaisons et opérateurs logiques",
      plan: "Comparaisons, opérateurs logiques et valeurs vrai/faux.",
      sections: [
        {
          title: "Poser des questions vrai/faux",
          body: `\`\`\`
5 > 3      // true
5 < 3      // false
5 >= 5     // true
5 !== 4    // true

// opérateurs logiques
true && false   // ET : vrai seulement si les deux sont vrais → false
true || false   // OU : vrai si au moins un est vrai → true
!true           // NON : inverse → false

const age = 16;
const autorise = age >= 13 && age < 18;  // true
\`\`\``,
        },
      ],
      keyPoints: ["&& = ET, || = OU, ! = NON.", "Une comparaison donne true ou false."],
      exercises: [{ title: "Évaluer", steps: ["Devine puis vérifie : (4 > 2) && (3 > 5), (4 > 2) || (3 > 5), !(10 === 10)."], correction: "false, true, false." }],
    },
    {
      num: 2,
      title: "if, else if, else",
      plan: "if, else if et else ; écrire des décisions lisibles.",
      sections: [
        {
          title: "Le SI / SINON en JavaScript",
          body: `\`\`\`
const note = 14;

if (note >= 16) {
  console.log("Très bien");
} else if (note >= 10) {
  console.log("Admis");
} else {
  console.log("À retravailler");
}
\`\`\`

C'est exactement le pseudo-code de la semaine 5, traduit. **Lisibilité :** indente le code à l'intérieur des accolades, mets les cas du plus précis au plus général.`,
        },
      ],
      keyPoints: ["if (condition) { } else if { } else { }", "Indenter l'intérieur des accolades."],
      exercises: [{ title: "Mention", steps: ["Écris un code qui affiche la mention selon la note : ≥ 16 Très bien, ≥ 14 Bien, ≥ 12 Assez bien, ≥ 10 Passable, sinon Insuffisant.", "Teste avec 17, 13, 9."] }],
    },
    {
      num: 3,
      title: "Boucles for et while",
      plan: "Boucles for et while ; contrôler une répétition.",
      sections: [
        {
          title: "Répéter",
          body: `\`\`\`
for (let i = 1; i <= 5; i++) {
  console.log("Tour", i);
}
// départ ; condition pour continuer ; ce qu'on fait après chaque tour

let essais = 0;
while (essais < 3) {
  console.log("Essai", essais + 1);
  essais++;   // sans ça : boucle infinie !
}
\`\`\`

\`i++\` signifie \`i = i + 1\`. **for** quand on connaît le nombre de tours, **while** quand on répète jusqu'à une condition.`,
        },
      ],
      keyPoints: ["for (départ; condition; pas).", "while : penser à faire évoluer la condition.", "i++ = i + 1."],
      exercises: [{ title: "Boucles", steps: ["Affiche la table de multiplication de 7 (7 × 1 à 7 × 10).", "Affiche les nombres pairs de 2 à 20."] }],
    },
    {
      num: 4,
      title: "Fonctions",
      plan: "Fonctions, paramètres, arguments et return.",
      sections: [
        {
          title: "Regrouper et réutiliser",
          body: `\`\`\`
function addition(a, b) {   // a et b : paramètres
  return a + b;             // renvoie le résultat
}
const resultat = addition(3, 4);  // 3 et 4 : arguments
console.log(resultat);            // 7

// version « fonction fléchée »
const carre = (n) => n * n;
console.log(carre(5));  // 25
\`\`\`

Une **fonction** est une recette réutilisable. Les **paramètres** sont les ingrédients attendus, les **arguments** les valeurs réellement données, \`return\` renvoie le résultat. Après \`return\`, la fonction s'arrête.`,
        },
      ],
      keyPoints: ["Paramètres = attendus ; arguments = donnés.", "return renvoie et arrête la fonction.", "Une fonction = une tâche."],
      exercises: [{ title: "Tes fonctions", steps: ["Écris estMajeur(age) qui renvoie true si age ≥ 18.", "Écris moyenne(a, b, c).", "Teste-les avec console.log."] }],
    },
    {
      num: 5,
      title: "Tableaux",
      plan: "Tableaux, indices et parcours d'une liste ; exercices de manipulation.",
      sections: [
        {
          title: "Des listes de valeurs",
          body: `\`\`\`
const taches = ["HTML", "CSS", "JavaScript"];
console.log(taches[0]);       // "HTML" (les indices commencent à 0)
console.log(taches.length);   // 3

taches.push("Projet");        // ajoute à la fin
taches.pop();                 // retire le dernier

for (const tache of taches) { // parcourir
  console.log(tache);
}

const notes = [12, 8, 15];
let somme = 0;
for (const n of notes) {
  somme += n;                 // somme = somme + n
}
console.log(somme / notes.length);
\`\`\``,
        },
      ],
      keyPoints: ["Indices à partir de 0.", "length = nombre d'éléments.", "push/pop, for…of pour parcourir."],
      exercises: [{ title: "Manipuler", steps: ["Crée un tableau de 5 matières.", "Affiche la première et la dernière (avec length - 1).", "Ajoute une matière, puis affiche-les toutes avec for…of."] }],
    },
    {
      num: 6,
      title: "Mini-programme : total avec règle",
      plan: "Mini-programme qui calcule un total et applique une règle simple.",
      sections: [
        {
          title: "Synthèse de la semaine",
          body: `\`\`\`
const panier = [2500, 1200, 4000, 800];   // prix en FCFA

function total(prix) {
  let somme = 0;
  for (const p of prix) somme += p;
  return somme;
}

function appliquerRemise(montant) {
  if (montant >= 5000) {
    return montant * 0.9;   // 10 % de remise dès 5 000
  }
  return montant;
}

const brut = total(panier);
console.log(\`Total : \${brut} FCFA\`);
console.log(\`À payer : \${appliquerRemise(brut)} FCFA\`);
\`\`\`

Modifie la règle : 5 % entre 5 000 et 9 999, 10 % à partir de 10 000. Teste avec plusieurs paniers.`,
        },
      ],
      keyPoints: ["Découper en petites fonctions.", "Tester plusieurs cas."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Termine le mini-programme, puis passe l'évaluation de la semaine 11."] }],
      videos: [mdnJs],
    },
  ],
  quiz: [
    { id: "q1", q: "true && false donne…", choices: ["true", "false", "undefined", "Erreur"], answer: 1, explain: "ET demande que les deux soient vrais." },
    { id: "q2", q: "false || true donne…", choices: ["true", "false", "null", "Erreur"], answer: 0, explain: "OU demande qu'au moins un soit vrai." },
    { id: "q3", q: "Dans if / else if / else, combien de blocs s'exécutent ?", choices: ["Tous", "Un seul au maximum", "Deux", "Aucun jamais"], answer: 1, explain: "Le premier dont la condition est vraie (ou else)." },
    { id: "q4", q: "for (let i = 0; i < 3; i++) fait combien de tours ?", choices: ["2", "3", "4", "Infini"], answer: 1, explain: "i = 0, 1, 2." },
    { id: "q5", q: "Que risque-t-on si on oublie essais++ dans un while ?", choices: ["Rien", "Une boucle infinie", "Une erreur de syntaxe", "Le tableau se vide"], answer: 1, explain: "La condition reste toujours vraie." },
    { id: "q6", q: "Que fait return ?", choices: ["Affiche une valeur", "Renvoie une valeur et arrête la fonction", "Recommence la fonction", "Crée une variable"], answer: 1, explain: "Pour afficher, c'est console.log." },
    { id: "q7", q: "Dans addition(3, 4), 3 et 4 sont…", choices: ["Des paramètres", "Des arguments", "Des tableaux", "Des retours"], answer: 1, explain: "Les paramètres sont dans la définition." },
    { id: "q8", q: "Le premier élément d'un tableau a l'indice…", choices: ["1", "0", "-1", "length"], answer: 1, explain: "Les indices commencent à 0." },
    { id: "q9", q: "taches.push(\"X\")…", choices: ["Retire X", "Ajoute X à la fin", "Ajoute X au début", "Trie le tableau"], answer: 1, explain: "pop retire le dernier." },
    { id: "q10", q: "Pour [10, 20, 30], que vaut length ?", choices: ["2", "3", "30", "60"], answer: 1, explain: "Il y a 3 éléments." },
  ],
};

export const s12: Week = {
  num: 12,
  code: "AZX-JS-303",
  title: "Interactions et projet final",
  month: 3,
  notions: "DOM, sélection d'éléments, événements, validation simple, débogage et projet final.",
  deliverable: "Présenter un mini-site interactif et expliquer son code.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Le DOM",
      plan: "DOM : représenter la page HTML comme une structure que JavaScript peut modifier.",
      sections: [
        {
          title: "La page vue par JavaScript",
          body: `Quand le navigateur lit ton HTML, il construit le **DOM** (*Document Object Model*) : un arbre d'objets où chaque balise est un **nœud**. JavaScript peut lire et modifier cet arbre, et la page change immédiatement.

\`\`\`
document            ← la page entière
 └ html
    ├ head
    └ body
       ├ h1
       └ ul
          ├ li
          └ li
\`\`\`

Dans la console, tape \`document.title\` ou \`document.body\` pour explorer.`,
        },
      ],
      keyPoints: ["DOM = arbre des éléments de la page.", "Modifier le DOM modifie la page en direct."],
      exercises: [{ title: "Explorer le DOM", steps: ["Dans la console de ta page, tape document.title puis document.title = \"Nouveau titre\".", "Regarde l'onglet du navigateur changer."] }],
    },
    {
      num: 2,
      title: "Sélectionner et modifier",
      plan: "Sélectionner un élément, lire/modifier un texte et ajouter/enlever une classe.",
      sections: [
        {
          title: "querySelector et classList",
          body: `\`\`\`
const titre = document.querySelector("h1");          // premier h1
const bouton = document.querySelector("#valider");   // id
const cartes = document.querySelectorAll(".carte");  // toutes les .carte

titre.textContent = "Bienvenue sur AZX";  // changer le texte
titre.classList.add("actif");            // ajouter une classe
titre.classList.remove("actif");         // l'enlever
titre.classList.toggle("actif");         // alterner
\`\`\`

\`querySelector\` utilise les mêmes sélecteurs que CSS. Changer une **classe** (et laisser le CSS gérer le style) est plus propre que modifier le style en JS.`,
        },
      ],
      keyPoints: ["querySelector = sélecteur CSS.", "textContent pour le texte.", "classList.add/remove/toggle."],
      exercises: [{ title: "Modifier la page", steps: ["Change le texte de ton h1 depuis script.js.", "Crée une classe CSS .surligne et ajoute-la à un paragraphe en JS."] }],
    },
    {
      num: 3,
      title: "Événements",
      plan: "Événements click et input ; addEventListener et réaction à une action utilisateur.",
      sections: [
        {
          title: "Réagir aux actions",
          body: `\`\`\`
const bouton = document.querySelector("#bouton");
const compteur = document.querySelector("#compteur");
let clics = 0;

bouton.addEventListener("click", () => {
  clics++;
  compteur.textContent = clics;
});

const champ = document.querySelector("#pseudo");
const apercu = document.querySelector("#apercu");
champ.addEventListener("input", () => {
  apercu.textContent = champ.value;   // se met à jour à chaque frappe
});
\`\`\`

\`addEventListener(événement, fonction)\` : « quand ceci arrive, exécute cela ».`,
        },
      ],
      keyPoints: ["addEventListener(\"click\", fonction).", "input réagit à chaque frappe.", "champ.value = texte saisi."],
      exercises: [{ title: "Compteur", steps: ["Crée un bouton + et un bouton − qui modifient un compteur affiché.", "Ajoute un champ dont le texte s'affiche en direct dans un paragraphe."] }],
    },
    {
      num: 4,
      title: "Valider un formulaire",
      plan: "Validation simple d'un formulaire fictif et messages d'erreur compréhensibles.",
      sections: [
        {
          title: "Vérifier avant d'accepter",
          body: `\`\`\`
const form = document.querySelector("form");
const erreur = document.querySelector("#erreur");

form.addEventListener("submit", (event) => {
  event.preventDefault();            // empêche le rechargement
  const pseudo = form.pseudo.value.trim();
  if (pseudo.length < 3) {
    erreur.textContent = "Le pseudo doit contenir au moins 3 caractères.";
    return;
  }
  erreur.textContent = "";
  console.log("Formulaire valide :", pseudo);
});
\`\`\`

Un bon message d'erreur dit **quoi corriger**, pas seulement « erreur ». Rappel : un vrai serveur doit revérifier les données.`,
        },
      ],
      keyPoints: ["event.preventDefault() empêche l'envoi.", "trim() enlève les espaces.", "Message d'erreur = quoi corriger."],
      exercises: [{ title: "Valider le formulaire de contact", steps: ["Reprends ton formulaire de la semaine 7.", "Vérifie : nom ≥ 2 caractères, e-mail contient @, message ≥ 10 caractères.", "Affiche un message clair sous chaque champ en erreur."] }],
    },
    {
      num: 5,
      title: "Construire le projet final",
      plan: "Construire le projet final, tester les cas normaux et les cas inattendus.",
      sections: [
        {
          title: "AZX Learning Tracker",
          body: `**Fonctions minimales** (PDF) :
- afficher le titre et une courte description ;
- présenter 5 à 8 tâches de formation ;
- permettre de cocher/décocher une tâche ;
- afficher le nombre de tâches terminées ;
- afficher un message lorsque toutes les tâches sont terminées ;
- adapter l'affichage au téléphone et au PC.

**Piste de départ :**
\`\`\`
const taches = ["Revoir HTML", "Revoir CSS", "Exercices JS", "Projet", "Documentation"];
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");

function majCompteur() {
  const faites = document.querySelectorAll("#liste input:checked").length;
  compteur.textContent = \`\${faites} / \${taches.length} terminées\`;
}
\`\`\`

**Tests :** tout cocher, tout décocher, cocher dans le désordre, petit écran.

*Extensions facultatives après validation des bases : sauvegarder dans le navigateur (localStorage), ajouter un filtre, améliorer l'accessibilité.*`,
        },
      ],
      keyPoints: ["Tester les cas normaux ET inattendus."],
      exercises: [{ title: "Construire", steps: ["Crée PROJETS/projet_mois3 avec index.html, style.css, script.js.", "Implémente les 6 fonctions minimales.", "Teste et note les bugs trouvés dans ton carnet."] }],
    },
    {
      num: 6,
      title: "Corriger, documenter, présenter",
      plan: "Corriger, documenter et présenter le projet ; bilan des acquis et lacunes à retravailler.",
      sections: [
        {
          title: "Barème de validation du projet",
          body: `| Critère | Points |
| Fonctionnement correct | 30 |
| Structure et organisation du code | 20 |
| Lisibilité et expérience utilisateur | 15 |
| Adaptation téléphone/ordinateur | 15 |
| Capacité à expliquer ses choix | 20 |
| **Total** | **100** |

**Objectif : 70/100 minimum** et surtout être capable de présenter et d'expliquer le travail. Si le résultat est inférieur, corrige le projet plutôt que de simplement passer à la suite.

**Documenter :** écris un fichier README.txt : ce que fait le projet, comment l'ouvrir, ce que tu as appris, ce qui reste à améliorer.

**Bilan final :** note ton niveau de confiance de 1 à 5 pour : informatique générale, fichiers et systèmes, Internet, logique, HTML, CSS, JavaScript et réalisation d'un mini-projet. Indique trois compétences que tu sais démontrer et trois points à renforcer (dans ton carnet).`,
        },
      ],
      keyPoints: ["70/100 minimum.", "Savoir expliquer son code compte autant que le code."],
      exercises: [{ title: "Évaluation finale", steps: ["Note-toi avec le barème.", "Remplis le bilan final dans le carnet.", "Passe l'évaluation de la semaine 12."] }],
      videos: [mdnJs],
    },
  ],
  quiz: [
    { id: "q1", q: "Le DOM est…", choices: ["Un langage", "La représentation en arbre de la page que JS peut modifier", "Un serveur", "Un fichier CSS"], answer: 1, explain: "Document Object Model." },
    { id: "q2", q: "document.querySelector(\".carte\") renvoie…", choices: ["Toutes les cartes", "Le premier élément avec la classe carte", "Un texte", "Rien"], answer: 1, explain: "querySelectorAll renvoie tous les éléments." },
    { id: "q3", q: "Pour changer le texte d'un élément :", choices: ["el.style = \"…\"", "el.textContent = \"…\"", "el.class = \"…\"", "el.value()"], answer: 1, explain: "textContent contient le texte." },
    { id: "q4", q: "classList.toggle(\"actif\")…", choices: ["Ajoute toujours", "Ajoute si absente, enlève si présente", "Supprime l'élément", "Change la couleur"], answer: 1, explain: "Il alterne." },
    { id: "q5", q: "Quel événement réagit à chaque frappe dans un champ ?", choices: ["click", "input", "submit", "load"], answer: 1, explain: "input se déclenche à chaque modification." },
    { id: "q6", q: "event.preventDefault() dans un submit…", choices: ["Envoie le formulaire", "Empêche le rechargement/envoi par défaut", "Vide le formulaire", "Valide automatiquement"], answer: 1, explain: "On peut alors valider en JS." },
    { id: "q7", q: "Un bon message d'erreur…", choices: ["Dit « Erreur »", "Explique quoi corriger", "Est en rouge seulement", "Est en anglais"], answer: 1, explain: "Ex. « Le pseudo doit contenir au moins 3 caractères. »" },
    { id: "q8", q: "Score minimum visé pour le projet final ?", choices: ["50/100", "70/100", "90/100", "100/100"], answer: 1, explain: "Et savoir l'expliquer." },
    { id: "q9", q: "Quel critère vaut le plus de points ?", choices: ["Lisibilité", "Fonctionnement correct", "Adaptation mobile", "Structure du code"], answer: 1, explain: "30 points." },
    { id: "q10", q: "Si le projet obtient moins que l'objectif…", choices: ["On passe à la suite", "On corrige le projet avant de continuer", "On l'abandonne", "On change de projet"], answer: 1, explain: "La compréhension prime sur la vitesse." },
  ],
};
