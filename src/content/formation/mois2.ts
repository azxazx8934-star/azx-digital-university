import type { Week } from "../types";

/** Semaines 6 à 9 (HTML et CSS). Programme du PDF ; explications rédigées par Claude, à vérifier. */

const mdn = { title: "MDN — apprendre le développement Web", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", lang: "en" as const };
const fccHtml = { title: "freeCodeCamp — cours vidéo HTML et CSS pour débutants", url: "https://www.youtube.com/watch?v=a_iQb1lnAEQ", lang: "en" as const };

export const s06: Week = {
  num: 6,
  code: "AZX-WEB-101",
  title: "Démarrer HTML",
  month: 2,
  notions: "Structure HTML, doctype, html, head, body, titres, paragraphes et commentaires.",
  deliverable: "Créer une page HTML propre, lisible et structurée.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Balise, élément, attribut",
      plan: "Rôle de HTML ; balise, élément, attribut et structure d'une page.",
      sections: [
        {
          title: "HTML décrit la structure",
          body: `**HTML** (*HyperText Markup Language*) décrit le **contenu et la structure** d'une page : titres, paragraphes, images, liens. Ce n'est pas un langage de programmation : il ne calcule rien.

- Une **balise** : \`<p>\` (ouvrante) et \`</p>\` (fermante).
- Un **élément** : la balise ouvrante + le contenu + la balise fermante : \`<p>Bonjour</p>\`.
- Un **attribut** : une information en plus dans la balise ouvrante : \`<a href="https://exemple.com">lien</a>\`.

Certains éléments n'ont pas de fermeture : \`<img>\`, \`<br>\`, \`<input>\`.`,
        },
      ],
      keyPoints: ["HTML = structure, pas calcul.", "Élément = ouvrante + contenu + fermante.", "Attribut = info en plus (href, src, alt)."],
      exercises: [{ title: "Identifier", steps: ["Dans <a href=\"cours.html\">Mes cours</a>, repère la balise, l'attribut, sa valeur et le contenu."], correction: "Balise : a. Attribut : href. Valeur : cours.html. Contenu : Mes cours." }],
      videos: [fccHtml],
    },
    {
      num: 2,
      title: "Ta première page index.html",
      plan: "Créer index.html et écrire doctype, html, head, title et body.",
      sections: [
        {
          title: "Le squelette d'une page",
          body: `Installe **VS Code** (site officiel code.visualstudio.com). Dans EXERCICES/S06, crée **index.html** :

\`\`\`
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ma première page</title>
  </head>
  <body>
    <h1>Bonjour !</h1>
  </body>
</html>
\`\`\`

- \`<!DOCTYPE html>\` : dit au navigateur que c'est du HTML moderne.
- \`<head>\` : informations sur la page (titre de l'onglet, encodage). Invisible dans la page.
- \`<body>\` : tout ce qui s'affiche.

Astuce VS Code : tape \`!\` puis Entrée dans un fichier .html pour générer ce squelette. Ouvre le fichier dans le navigateur par double-clic.`,
        },
      ],
      keyPoints: ["head = infos ; body = affichage.", "charset UTF-8 pour les accents.", "viewport pour le téléphone."],
      exercises: [{ title: "Créer et ouvrir", steps: ["Crée index.html avec le squelette.", "Change le titre et le h1.", "Ouvre-la dans le navigateur, modifie, enregistre (Ctrl + S), recharge (F5)."] }],
    },
    {
      num: 3,
      title: "Titres, paragraphes, commentaires",
      plan: "Titres h1–h6, paragraphes, emphase et commentaires.",
      sections: [
        {
          title: "Le texte",
          body: `\`\`\`
<h1>Titre principal (un seul par page)</h1>
<h2>Sous-titre</h2>
<h3>Sous-sous-titre</h3>
<p>Un paragraphe avec <strong>un mot important</strong> et <em>une emphase</em>.</p>
<!-- Ceci est un commentaire : invisible dans la page -->
\`\`\`

Les titres vont de h1 à h6 et forment un plan logique : ne saute pas de niveaux pour le style (le style, c'est le CSS). \`<strong>\` = important, \`<em>\` = accentué. Les **commentaires** servent à te laisser des notes dans le code.`,
        },
      ],
      keyPoints: ["Un seul h1 par page.", "Les titres suivent un plan logique.", "<!-- --> pour commenter."],
      exercises: [{ title: "Structurer un texte", steps: ["Écris une page « Ma semaine de formation » avec un h1, trois h2 (une par jour) et un paragraphe sous chacun.", "Mets un mot important en strong et ajoute un commentaire."] }],
    },
    {
      num: 4,
      title: "Listes, liens et chemins relatifs",
      plan: "Listes ordonnées/non ordonnées, liens et chemins relatifs.",
      sections: [
        {
          title: "Listes et liens",
          body: `\`\`\`
<ul>             <!-- liste à puces -->
  <li>HTML</li>
  <li>CSS</li>
</ul>
<ol>             <!-- liste numérotée -->
  <li>Comprendre</li>
  <li>Pratiquer</li>
</ol>
<a href="https://developer.mozilla.org">MDN (lien externe)</a>
<a href="contact.html">Contact (même dossier)</a>
<a href="pages/apropos.html">À propos (sous-dossier)</a>
<a href="../index.html">Accueil (dossier parent)</a>
\`\`\`

Un **chemin relatif** part du fichier actuel ; \`..\` remonte d'un dossier. Un **chemin absolu** commence par \`https://\`.`,
        },
      ],
      keyPoints: ["ul = puces, ol = numéros, li = élément.", "href relatif : depuis le fichier actuel ; .. = parent."],
      exercises: [{ title: "Mini-site de 2 pages", steps: ["Crée index.html et contact.html dans le même dossier.", "Ajoute un lien de l'une vers l'autre et retour.", "Ajoute une liste de tes 3 ressources préférées avec des liens externes."] }],
    },
    {
      num: 5,
      title: "Images et texte alternatif",
      plan: "Images, texte alternatif alt, organisation des fichiers et vérification dans le navigateur.",
      sections: [
        {
          title: "Ajouter une image",
          body: `\`\`\`
<img src="images/ordinateur.jpg" alt="Un ordinateur portable ouvert sur un bureau" width="400">
\`\`\`

- \`src\` : le chemin de l'image.
- \`alt\` : description de l'image. Lue par les lecteurs d'écran (personnes aveugles) et affichée si l'image ne charge pas. **Toujours** la remplir.

Range tes images dans un sous-dossier \`images/\`. Si l'image ne s'affiche pas : vérifie le nom exact (majuscules !), l'extension et le chemin. Utilise F12 > Console pour voir l'erreur.`,
        },
      ],
      keyPoints: ["alt est obligatoire et descriptif.", "Images dans un dossier images/.", "Erreur d'image = souvent un chemin faux."],
      exercises: [{ title: "Ajouter des images", steps: ["Crée un dossier images/ et mets-y 2 images libres de droits.", "Affiche-les avec un alt descriptif.", "Casse volontairement un chemin et observe le résultat."] }],
    },
    {
      num: 6,
      title: "Page de présentation personnelle",
      plan: "Construire une page de présentation personnelle sans publier de données privées.",
      sections: [
        {
          title: "Mini-projet",
          body: `Construis **presentation.html** avec :

- un h1 avec ton pseudo (pas ton nom complet) ;
- un paragraphe « Qui je suis » ;
- une liste de tes centres d'intérêt ;
- une liste numérotée de tes objectifs de formation ;
- une image (pas une photo de toi) ;
- deux liens externes vers des ressources que tu utilises.

**Vie privée :** pas d'adresse, de numéro de téléphone, d'école ou de photo personnelle. Une page web peut être vue par n'importe qui.`,
        },
      ],
      keyPoints: ["Jamais de données privées sur une page web."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Termine la page, puis passe l'évaluation de la semaine 6."] }],
      videos: [mdn],
    },
  ],
  quiz: [
    { id: "q1", q: "HTML sert à…", choices: ["Faire des calculs", "Décrire la structure et le contenu d'une page", "Styliser les couleurs", "Gérer une base de données"], answer: 1, explain: "Le style, c'est CSS ; la logique, JavaScript." },
    { id: "q2", q: "Dans <a href=\"x.html\">Lien</a>, href est…", choices: ["Une balise", "Un attribut", "Un contenu", "Un commentaire"], answer: 1, explain: "C'est un attribut de la balise a." },
    { id: "q3", q: "Où met-on le titre de l'onglet ?", choices: ["Dans <body>", "Dans <title> à l'intérieur de <head>", "Dans <h1>", "Dans <footer>"], answer: 1, explain: "Le head contient les informations sur la page." },
    { id: "q4", q: "Combien de h1 par page ?", choices: ["Autant qu'on veut", "Un seul, en principe", "Aucun", "Six"], answer: 1, explain: "Le h1 est le titre principal." },
    { id: "q5", q: "Quelle balise crée une liste à puces ?", choices: ["<ol>", "<ul>", "<li>", "<list>"], answer: 1, explain: "ul = unordered list." },
    { id: "q6", q: "href=\"../index.html\" pointe vers…", choices: ["Un sous-dossier", "Le dossier parent", "Un site externe", "Le même fichier"], answer: 1, explain: ".. remonte d'un niveau." },
    { id: "q7", q: "À quoi sert alt sur une image ?", choices: ["Changer sa taille", "La décrire pour les lecteurs d'écran et si elle ne charge pas", "La rendre cliquable", "Rien"], answer: 1, explain: "C'est essentiel pour l'accessibilité." },
    { id: "q8", q: "Comment écrire un commentaire HTML ?", choices: ["// commentaire", "<!-- commentaire -->", "# commentaire", "/* commentaire */"], answer: 1, explain: "// et /* */ sont pour JS et CSS." },
    { id: "q9", q: "Pourquoi <meta charset=\"UTF-8\"> ?", choices: ["Pour les couleurs", "Pour afficher correctement les accents", "Pour la vitesse", "Pour le référencement uniquement"], answer: 1, explain: "UTF-8 gère tous les caractères." },
    { id: "q10", q: "Que ne faut-il pas mettre sur une page de présentation publique ?", choices: ["Ses centres d'intérêt", "Son numéro de téléphone et son adresse", "Un pseudo", "Des liens vers des ressources"], answer: 1, explain: "Ce sont des données privées." },
  ],
};

export const s07: Week = {
  num: 7,
  code: "AZX-WEB-102",
  title: "HTML sémantique et formulaires",
  month: 2,
  notions: "Liens, images, listes, tableaux, formulaires, labels, boutons et accessibilité.",
  deliverable: "Produire une page HTML sémantique avec un formulaire de démonstration.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Les balises sémantiques",
      plan: "Balises sémantiques : header, nav, main, section, article, aside et footer.",
      sections: [
        {
          title: "Donner du sens à la structure",
          body: `Les balises **sémantiques** disent ce que *représente* chaque partie :

\`\`\`
<header>  en-tête du site (logo, titre)  </header>
<nav>     menu de navigation             </nav>
<main>    contenu principal (un seul)    </main>
  <section> une partie thématique </section>
  <article> un contenu autonome (un billet, une carte) </article>
<aside>   contenu secondaire (encadré)   </aside>
<footer>  pied de page                   </footer>
\`\`\`

Avant, tout était fait avec \`<div>\` (une boîte sans sens). Les balises sémantiques aident les lecteurs d'écran, les moteurs de recherche et… toi, pour relire ton code.`,
        },
      ],
      keyPoints: ["Sémantique = la balise dit ce qu'est le contenu.", "Un seul <main> par page.", "div = boîte sans signification."],
      exercises: [{ title: "Restructurer", steps: ["Reprends ta page de présentation et organise-la avec header, nav, main, section et footer."] }],
    },
    {
      num: 2,
      title: "Liens, images et accessibilité",
      plan: "Liens internes/externes, images et bonnes pratiques d'accessibilité.",
      sections: [
        {
          title: "Pour que tout le monde puisse utiliser ta page",
          body: `- **Liens clairs** : « Voir le cours HTML » plutôt que « cliquez ici ».
- **Lien externe dans un nouvel onglet** : \`<a href="https://…" target="_blank" rel="noopener">\`.
- **Lien interne vers une section** : \`<a href="#contact">\` vers \`<section id="contact">\`.
- **alt** descriptif ; \`alt=""\` pour une image purement décorative.
- Respecter l'ordre des titres, utiliser \`lang="fr"\` sur \`<html>\`.

L'**accessibilité** permet aux personnes avec un handicap (vue, mobilité) d'utiliser la page, souvent au clavier ou avec un lecteur d'écran.`,
        },
      ],
      keyPoints: ["Texte de lien explicite.", "#id pour aller à une section.", "Accessibilité = utilisable par tous."],
      exercises: [{ title: "Navigation interne", steps: ["Ajoute un menu dans <nav> avec des liens #presentation, #objectifs, #contact vers les sections correspondantes.", "Navigue dans ta page uniquement avec la touche Tab et Entrée."] }],
    },
    {
      num: 3,
      title: "Les tableaux",
      plan: "Tableaux : lignes, cellules, en-têtes ; choisir un tableau uniquement pour des données tabulaires.",
      sections: [
        {
          title: "Des données en lignes et colonnes",
          body: `\`\`\`
<table>
  <caption>Mon planning</caption>
  <thead>
    <tr><th>Jour</th><th>Matière</th></tr>
  </thead>
  <tbody>
    <tr><td>Lundi</td><td>HTML</td></tr>
    <tr><td>Mardi</td><td>CSS</td></tr>
  </tbody>
</table>
\`\`\`

\`tr\` = ligne, \`th\` = cellule d'en-tête, \`td\` = cellule. **Règle :** un tableau sert uniquement à des données tabulaires (planning, notes, prix), **jamais** à faire la mise en page. Pour la mise en page, on utilisera CSS.`,
        },
      ],
      keyPoints: ["tr ligne, th en-tête, td cellule.", "Tableau = données, jamais mise en page."],
      exercises: [{ title: "Planning de la semaine", steps: ["Crée un tableau de ton planning de formation (jour, thème, durée)."] }],
    },
    {
      num: 4,
      title: "Les formulaires",
      plan: "Formulaires : form, label, input, textarea, select et button ; comprendre les types courants.",
      sections: [
        {
          title: "Recueillir une saisie",
          body: `\`\`\`
<form>
  <label for="pseudo">Pseudo</label>
  <input type="text" id="pseudo" name="pseudo">

  <label for="email">E-mail</label>
  <input type="email" id="email" name="email">

  <label for="niveau">Niveau</label>
  <select id="niveau" name="niveau">
    <option>Débutant</option>
    <option>Intermédiaire</option>
  </select>

  <label for="message">Message</label>
  <textarea id="message" name="message"></textarea>

  <button type="submit">Envoyer</button>
</form>
\`\`\`

Le \`for\` du label doit correspondre à l'\`id\` du champ : cliquer sur le label active le champ, et les lecteurs d'écran l'annoncent. Types courants : text, email, password, number, date, checkbox, radio.`,
        },
      ],
      keyPoints: ["label for = id du champ.", "Le type adapte le clavier et la validation."],
      exercises: [{ title: "Premier formulaire", steps: ["Crée un formulaire d'inscription fictif avec pseudo, e-mail, niveau et message.", "Teste le type email avec une adresse invalide."] }],
    },
    {
      num: 5,
      title: "Validation côté navigateur",
      plan: "Attributs name, required, placeholder et notions de validation côté navigateur.",
      sections: [
        {
          title: "Aider l'utilisateur à bien remplir",
          body: `- \`name\` : le nom de la donnée envoyée (indispensable pour l'envoi).
- \`required\` : champ obligatoire, le navigateur bloque l'envoi s'il est vide.
- \`placeholder\` : exemple affiché en gris (ne remplace pas le label).
- \`minlength\`, \`maxlength\`, \`min\`, \`max\` : limites.

\`\`\`
<input type="text" name="pseudo" required minlength="3" placeholder="ex. azx_lab">
\`\`\`

**Important :** la validation du navigateur aide l'utilisateur, mais ne protège pas un vrai site : une personne malveillante peut la contourner. Un vrai serveur doit toujours revérifier les données.`,
        },
      ],
      keyPoints: ["required bloque un champ vide.", "placeholder ≠ label.", "La validation navigateur ne suffit jamais pour la sécurité."],
      exercises: [{ title: "Renforcer le formulaire", steps: ["Ajoute required, minlength et placeholder à ton formulaire.", "Essaie d'envoyer avec des champs vides et observe les messages."] }],
    },
    {
      num: 6,
      title: "Mini-projet : formulaire de contact",
      plan: "Mini-projet : formulaire de contact fictif, sans envoyer de vraies informations.",
      sections: [
        {
          title: "Page de contact sémantique",
          body: `Crée **contact.html** :

- header avec le titre du site, nav avec liens vers tes autres pages ;
- main avec une section d'introduction et le formulaire (nom, e-mail, sujet en select, message, case « j'accepte », bouton) ;
- tous les champs avec label, name et required là où c'est utile ;
- footer avec « Projet de formation AZX — données fictives ».

Le formulaire n'envoie rien pour l'instant (pas de serveur) : **ne saisis jamais de vraies informations** dans un formulaire de test.`,
        },
      ],
      keyPoints: ["Formulaire de test = données fictives."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Passe l'évaluation de la semaine 7."] }],
      videos: [mdn],
    },
  ],
  quiz: [
    { id: "q1", q: "Quelle balise pour le menu de navigation ?", choices: ["<menu>", "<nav>", "<header>", "<aside>"], answer: 1, explain: "nav contient les liens de navigation." },
    { id: "q2", q: "Combien de <main> par page ?", choices: ["Un seul", "Deux", "Autant que de sections", "Aucun"], answer: 0, explain: "main contient le contenu principal unique." },
    { id: "q3", q: "Un bon texte de lien est…", choices: ["Cliquez ici", "Voir le cours HTML", "Lien", "Ici"], answer: 1, explain: "Il doit dire où il mène." },
    { id: "q4", q: "<a href=\"#contact\"> mène à…", choices: ["Une page contact.html", "L'élément qui a id=\"contact\" dans la page", "Un e-mail", "Un site externe"], answer: 1, explain: "# vise un id." },
    { id: "q5", q: "Dans un tableau, <th> est…", choices: ["Une ligne", "Une cellule d'en-tête", "Le tableau entier", "Une légende"], answer: 1, explain: "tr = ligne, td = cellule, th = en-tête." },
    { id: "q6", q: "Utiliser un tableau pour la mise en page est…", choices: ["Recommandé", "À éviter", "Obligatoire", "Plus accessible"], answer: 1, explain: "Les tableaux sont pour les données." },
    { id: "q7", q: "Le for du label doit correspondre…", choices: ["Au name du champ", "À l'id du champ", "Au type", "Au placeholder"], answer: 1, explain: "for = id relie label et champ." },
    { id: "q8", q: "required sur un champ…", choices: ["Le cache", "Le rend obligatoire", "Le chiffre", "L'envoie au serveur"], answer: 1, explain: "Le navigateur bloque l'envoi s'il est vide." },
    { id: "q9", q: "La validation du navigateur suffit-elle pour la sécurité ?", choices: ["Oui", "Non, le serveur doit revérifier", "Oui avec HTTPS", "Oui avec required"], answer: 1, explain: "Elle peut être contournée." },
    { id: "q10", q: "Quel type d'input pour un e-mail ?", choices: ["text", "email", "mail", "address"], answer: 1, explain: "type=\"email\" vérifie le format et adapte le clavier mobile." },
  ],
};

export const s08: Week = {
  num: 8,
  code: "AZX-WEB-201",
  title: "Fondamentaux CSS",
  month: 2,
  notions: "Sélecteurs, cascade, héritage, couleurs, polices, unités, bordures, marges et padding.",
  deliverable: "Séparer contenu HTML et présentation CSS.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "Relier style.css",
      plan: "Rôle de CSS ; relier un fichier style.css à la page HTML.",
      sections: [
        {
          title: "CSS habille la page",
          body: `**CSS** (*Cascading Style Sheets*) décrit l'apparence : couleurs, tailles, espacements, mise en page. HTML = le squelette, CSS = les vêtements.

Dans le \`<head>\` :
\`\`\`
<link rel="stylesheet" href="style.css">
\`\`\`

Dans **style.css** :
\`\`\`
body {
  background-color: #0f172a;
  color: white;
  font-family: Arial, sans-serif;
}
\`\`\`

Une **règle** = un sélecteur (\`body\`) + des déclarations \`propriété: valeur;\` entre accolades.`,
        },
      ],
      keyPoints: ["CSS = apparence.", "<link rel=\"stylesheet\"> dans le head.", "sélecteur { propriété: valeur; }"],
      exercises: [{ title: "Premier style", steps: ["Crée style.css à côté de ta page et relie-le.", "Change la couleur de fond, la couleur du texte et la police.", "Vérifie que ça marche en rechargeant la page."] }],
    },
    {
      num: 2,
      title: "Sélecteurs, cascade et spécificité",
      plan: "Sélecteurs d'élément, classe et identifiant ; comprendre la cascade et la spécificité.",
      sections: [
        {
          title: "Cibler les bons éléments",
          body: `\`\`\`
p { color: gray; }            /* tous les <p> */
.important { color: red; }    /* class="important" */
#titre { font-size: 40px; }   /* id="titre" (unique) */
nav a { color: white; }       /* les <a> dans <nav> */
\`\`\`

- **Cascade** : si deux règles de même force visent le même élément, la dernière écrite gagne.
- **Spécificité** : une règle plus précise gagne. Ordre de force : élément < classe < id.
- **Héritage** : certaines propriétés (couleur, police) passent du parent aux enfants.

Conseil : utilise surtout des **classes**, réutilisables ; garde les id pour les liens internes.`,
        },
      ],
      keyPoints: ["élément < classe < id.", "À force égale, la dernière règle gagne.", "Préférer les classes."],
      exercises: [{ title: "Tester la spécificité", steps: ["Donne à un paragraphe class=\"important\".", "Écris p { color: gray; } puis .important { color: red; }.", "Inverse l'ordre des règles : la couleur change-t-elle ? Pourquoi ?"], correction: "Non : la classe est plus spécifique que l'élément, elle gagne quel que soit l'ordre." }],
    },
    {
      num: 3,
      title: "Couleurs, polices et lisibilité",
      plan: "Couleurs, arrière-plans, polices, tailles, alignement et lisibilité.",
      sections: [
        {
          title: "Rendre le texte agréable",
          body: `- **Couleurs** : nom (\`red\`), hexadécimal (\`#1e40af\`), rgb (\`rgb(30, 64, 175)\`).
- **Arrière-plan** : \`background-color\`.
- **Police** : \`font-family: "Segoe UI", Arial, sans-serif;\` (on donne des secours).
- **Taille** : \`font-size: 1.125rem;\` ; **graisse** : \`font-weight: bold;\`.
- **Alignement** : \`text-align: center;\`.
- **Interligne** : \`line-height: 1.6;\`, très important pour la lecture.

**Lisibilité :** fort contraste entre texte et fond, pas plus de 2 polices, lignes pas trop longues.`,
        },
      ],
      keyPoints: ["Contraste fort.", "line-height ≈ 1.5 à 1.7.", "Toujours une police de secours."],
      exercises: [{ title: "Palette", steps: ["Choisis 3 couleurs (fond, texte, accent).", "Applique-les à ta page avec un interligne de 1.6.", "Vérifie que le texte reste lisible."] }],
    },
    {
      num: 4,
      title: "Le modèle de boîte",
      plan: "Modèle de boîte : contenu, padding, bordure et marge ; largeur et hauteur.",
      sections: [
        {
          title: "Chaque élément est une boîte",
          body: `De l'intérieur vers l'extérieur :

1. **Contenu** (texte, image) ;
2. **padding** : espace intérieur, entre le contenu et la bordure ;
3. **border** : la bordure ;
4. **margin** : espace extérieur, entre la boîte et ses voisines.

\`\`\`
.carte {
  width: 300px;
  padding: 16px;
  border: 2px solid #334155;
  margin: 24px auto;  /* auto à gauche/droite = centré */
}
* { box-sizing: border-box; }  /* width inclut padding et bordure */
\`\`\`

Astuce : F12 > Inspecter un élément montre sa boîte en couleurs.`,
        },
      ],
      keyPoints: ["contenu → padding → border → margin.", "box-sizing: border-box simplifie les calculs.", "margin: auto centre horizontalement."],
      exercises: [{ title: "Inspecter", steps: ["Crée une div.carte avec padding, bordure et marge.", "Inspecte-la avec F12 et observe le schéma de la boîte."] }],
    },
    {
      num: 5,
      title: "Bordures, arrondis, ombres et hover",
      plan: "Bordures, arrondis, ombres légères, états hover et cohérence visuelle.",
      sections: [
        {
          title: "Les finitions",
          body: `\`\`\`
.bouton {
  background: #2563eb;
  color: white;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;                       /* coins arrondis */
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);    /* ombre légère */
  transition: background 0.2s;
}
.bouton:hover {                             /* au survol */
  background: #1d4ed8;
}
\`\`\`

**Cohérence** : mêmes arrondis, mêmes ombres, mêmes couleurs partout. Une interface sobre et cohérente paraît plus professionnelle qu'une page pleine d'effets.`,
        },
      ],
      keyPoints: ["border-radius, box-shadow.", ":hover = au survol.", "Cohérence > effets."],
      exercises: [{ title: "Un bouton soigné", steps: ["Stylise le bouton de ton formulaire avec arrondi, ombre et effet hover."] }],
    },
    {
      num: 6,
      title: "Carte de présentation soignée",
      plan: "Transformer la page personnelle en carte de présentation soignée.",
      sections: [
        {
          title: "Mini-projet",
          body: `Transforme presentation.html en **carte** centrée :

- fond de page sombre ou clair, carte d'une autre couleur ;
- largeur max 600px, centrée avec margin auto ;
- padding confortable, coins arrondis, ombre légère ;
- titres et texte avec une hiérarchie claire ;
- liens et bouton avec effet hover.

**Règle :** aucun style dans le HTML (pas d'attribut style=""). Tout est dans style.css.`,
        },
      ],
      keyPoints: ["Tout le style dans style.css."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Passe l'évaluation de la semaine 8."] }],
      videos: [fccHtml],
    },
  ],
  quiz: [
    { id: "q1", q: "Comment relier style.css ?", choices: ["<style src=\"style.css\">", "<link rel=\"stylesheet\" href=\"style.css\">", "<css>style.css</css>", "<script src=\"style.css\">"], answer: 1, explain: "La balise link dans le head." },
    { id: "q2", q: "Quel sélecteur vise class=\"carte\" ?", choices: ["#carte", ".carte", "carte", "*carte"], answer: 1, explain: ". pour les classes, # pour les id." },
    { id: "q3", q: "Qui gagne : p { } ou .intro { } sur <p class=\"intro\"> ?", choices: ["p", ".intro", "Le premier écrit", "Aucun"], answer: 1, explain: "La classe est plus spécifique." },
    { id: "q4", q: "À spécificité égale, quelle règle s'applique ?", choices: ["La première", "La dernière écrite", "La plus courte", "Aucune"], answer: 1, explain: "C'est la cascade." },
    { id: "q5", q: "Le padding est…", choices: ["L'espace extérieur", "L'espace intérieur entre contenu et bordure", "La bordure", "La couleur"], answer: 1, explain: "margin = extérieur." },
    { id: "q6", q: "margin: 0 auto sur un bloc de largeur fixe…", choices: ["Le cache", "Le centre horizontalement", "Le met en haut", "Supprime ses marges"], answer: 1, explain: "Les marges auto se partagent l'espace." },
    { id: "q7", q: ":hover s'applique…", choices: ["Au clic", "Au survol de la souris", "Au chargement", "Jamais"], answer: 1, explain: "C'est une pseudo-classe d'état." },
    { id: "q8", q: "Que fait box-sizing: border-box ?", choices: ["Ajoute une bordure", "La largeur inclut padding et bordure", "Arrondit les coins", "Centre la boîte"], answer: 1, explain: "Les calculs de taille deviennent plus simples." },
    { id: "q9", q: "Une bonne lisibilité demande…", choices: ["Un faible contraste", "Un fort contraste et un interligne confortable", "5 polices différentes", "Du texte tout en majuscules"], answer: 1, explain: "Contraste et line-height sont essentiels." },
    { id: "q10", q: "Pourquoi séparer HTML et CSS ?", choices: ["C'est obligatoire techniquement", "Pour un code plus clair et un style réutilisable", "Pour aller plus vite sur Internet", "Pour la sécurité"], answer: 1, explain: "Le contenu et la présentation évoluent séparément." },
  ],
};

export const s09: Week = {
  num: 9,
  code: "AZX-WEB-202",
  title: "Mise en page responsive",
  month: 2,
  notions: "Box model, display, Flexbox, Grid, media queries, mobile-first et tests sur plusieurs écrans.",
  deliverable: "Obtenir une page lisible sur téléphone et ordinateur.",
  source: "a-verifier",
  days: [
    {
      num: 1,
      title: "display et flux normal",
      plan: "display, block, inline et inline-block ; comprendre le flux normal.",
      sections: [
        {
          title: "Comment les éléments se placent",
          body: `Par défaut, les éléments suivent le **flux normal** :

- **block** (\`div\`, \`p\`, \`h1\`, \`section\`) : prend toute la largeur, commence sur une nouvelle ligne.
- **inline** (\`a\`, \`strong\`, \`span\`) : reste dans la ligne de texte, ignore width/height.
- **inline-block** : reste dans la ligne mais accepte width, height et padding vertical.
- **none** : l'élément disparaît.

\`\`\`
nav a { display: inline-block; padding: 8px 12px; }
\`\`\``,
        },
      ],
      keyPoints: ["block = nouvelle ligne, pleine largeur.", "inline = dans le texte.", "inline-block = les deux."],
      exercises: [{ title: "Observer", steps: ["Donne une bordure à un p et à un a pour voir leur boîte.", "Passe le a en display: inline-block et ajoute un padding."] }],
    },
    {
      num: 2,
      title: "Flexbox",
      plan: "Flexbox : axe principal, axe secondaire, align-items, justify-content, gap et flex-wrap.",
      sections: [
        {
          title: "Aligner sur une ligne ou une colonne",
          body: `\`\`\`
.menu {
  display: flex;
  flex-direction: row;           /* axe principal horizontal (column = vertical) */
  justify-content: space-between;/* répartition sur l'axe principal */
  align-items: center;           /* alignement sur l'axe secondaire */
  gap: 16px;                     /* espace entre éléments */
  flex-wrap: wrap;               /* passer à la ligne si pas de place */
}
\`\`\`

Flexbox est idéal pour une **dimension** : une barre de menu, une rangée de boutons, centrer un élément.

Centrer parfaitement : \`display:flex; justify-content:center; align-items:center;\`.`,
        },
      ],
      keyPoints: ["display: flex sur le parent.", "justify-content = axe principal ; align-items = axe secondaire.", "gap pour espacer."],
      exercises: [{ title: "Barre de navigation", steps: ["Mets ton header en flex : titre à gauche, menu à droite.", "Ajoute flex-wrap et réduis la fenêtre pour voir le passage à la ligne."] }],
    },
    {
      num: 3,
      title: "CSS Grid",
      plan: "CSS Grid : colonnes, lignes, fractions et écartements.",
      sections: [
        {
          title: "Une grille en deux dimensions",
          body: `\`\`\`
.cartes {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3 colonnes égales */
  gap: 20px;
}
\`\`\`

- \`fr\` = une fraction de l'espace disponible. \`2fr 1fr\` = la première colonne deux fois plus large.
- \`repeat(3, 1fr)\` = 3 colonnes égales.
- Astuce responsive sans media query :
\`\`\`
grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
\`\`\`

Grid est idéal pour **deux dimensions** : grilles de cartes, mise en page globale.`,
        },
      ],
      keyPoints: ["Grid = lignes ET colonnes.", "fr = fraction de l'espace.", "auto-fit + minmax = grille qui s'adapte."],
      exercises: [{ title: "Grille de cartes", steps: ["Crée 6 cartes (article) dans une section.cartes.", "Affiche-les en grille de 3 colonnes, puis essaie auto-fit + minmax."] }],
    },
    {
      num: 4,
      title: "Unités flexibles",
      plan: "Unités %, rem, em, vw/vh et tailles flexibles ; éviter les dimensions rigides inutiles.",
      sections: [
        {
          title: "Des tailles qui s'adaptent",
          body: `- \`px\` : fixe. À limiter pour les largeurs.
- \`%\` : pourcentage du parent.
- \`rem\` : relatif à la taille de police de la page (1rem ≈ 16px par défaut). Idéal pour les textes et espacements.
- \`em\` : relatif à la police de l'élément parent.
- \`vw\` / \`vh\` : pourcentage de la largeur / hauteur de l'écran.

**Bonne pratique :** \`max-width: 1100px; width: 100%;\` plutôt que \`width: 1100px;\` qui déborde sur téléphone. Images : \`img { max-width: 100%; height: auto; }\`.`,
        },
      ],
      keyPoints: ["rem pour textes et espaces.", "max-width plutôt que width fixe.", "img { max-width: 100%; }"],
      exercises: [{ title: "Chasser les tailles rigides", steps: ["Remplace les width en px de ta page par max-width + width: 100%.", "Passe tes font-size en rem."] }],
    },
    {
      num: 5,
      title: "Media queries et mobile-first",
      plan: "Media queries et approche mobile-first ; tester la page à différentes largeurs.",
      sections: [
        {
          title: "Adapter selon l'écran",
          body: `**Mobile-first** : on écrit d'abord le style pour téléphone (une colonne), puis on ajoute des règles pour les grands écrans.

\`\`\`
.cartes { display: grid; grid-template-columns: 1fr; gap: 16px; }

@media (min-width: 700px) {
  .cartes { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1000px) {
  .cartes { grid-template-columns: repeat(3, 1fr); }
}
\`\`\`

**Tester** : F12 > icône téléphone/tablette (mode appareil) pour simuler plusieurs écrans. N'oublie pas la balise meta viewport dans le head.`,
        },
      ],
      keyPoints: ["Mobile-first : téléphone d'abord, puis min-width.", "Tester en mode appareil (F12).", "meta viewport obligatoire."],
      exercises: [{ title: "Responsive", steps: ["Rends ta grille de cartes : 1 colonne sur téléphone, 2 sur tablette, 3 sur PC.", "Teste à 375px, 768px et 1280px."] }],
    },
    {
      num: 6,
      title: "Page d'accueil responsive",
      plan: "Créer une page d'accueil responsive avec en-tête, contenu principal et cartes.",
      sections: [
        {
          title: "Projet fin de mois 2 — site statique",
          body: `Assemble ton **site web statique** :

- page d'accueil avec header (flex), section de présentation, grille de cartes (grid), footer ;
- page de présentation (semaine 6–8) et page contact avec formulaire (semaine 7) ;
- une seule feuille style.css partagée ;
- lisible sur téléphone et ordinateur, sans défilement horizontal.

Range-le dans PROJETS/projet_mois2 et coche les livrables du mois 2 dans l'appli.`,
        },
      ],
      keyPoints: ["Pas de défilement horizontal sur téléphone."],
      exercises: [{ title: "Quiz de la semaine", steps: ["Passe l'évaluation de la semaine 9."] }],
      videos: [{ title: "freeCodeCamp — cours HTML et CSS plus approfondi", url: "https://www.youtube.com/watch?v=dX8396ZmSPk", lang: "en" }],
    },
  ],
  quiz: [
    { id: "q1", q: "Un élément block…", choices: ["Reste dans la ligne de texte", "Prend toute la largeur et commence sur une nouvelle ligne", "Est invisible", "Ne peut pas avoir de marge"], answer: 1, explain: "Ex. div, p, h1." },
    { id: "q2", q: "Pour aligner des éléments sur une ligne, on utilise surtout…", choices: ["Flexbox", "Les tableaux", "float", "position: absolute"], answer: 0, explain: "Flexbox gère une dimension." },
    { id: "q3", q: "justify-content agit sur…", choices: ["L'axe secondaire", "L'axe principal", "La couleur", "La police"], answer: 1, explain: "align-items agit sur l'axe secondaire." },
    { id: "q4", q: "grid-template-columns: 2fr 1fr donne…", choices: ["Deux colonnes égales", "Une première colonne deux fois plus large", "Trois colonnes", "Une ligne"], answer: 1, explain: "fr partage l'espace disponible." },
    { id: "q5", q: "1rem correspond par défaut à environ…", choices: ["1px", "16px", "100%", "1vw"], answer: 1, explain: "C'est la taille de police de base." },
    { id: "q6", q: "Pourquoi éviter width: 1200px ?", choices: ["C'est trop petit", "Ça déborde sur téléphone", "Ce n'est pas du CSS", "Ça change la couleur"], answer: 1, explain: "Préférer max-width." },
    { id: "q7", q: "Mobile-first signifie…", choices: ["Faire seulement une version mobile", "Écrire d'abord pour téléphone puis ajouter pour grands écrans", "Tester sur mobile à la fin", "Utiliser une appli mobile"], answer: 1, explain: "On ajoute des media queries en min-width." },
    { id: "q8", q: "@media (min-width: 700px) s'applique…", choices: ["En dessous de 700px", "À partir de 700px de large", "Seulement à 700px", "Jamais"], answer: 1, explain: "min-width = largeur minimale." },
    { id: "q9", q: "Comment tester plusieurs tailles d'écran ?", choices: ["Acheter plusieurs téléphones", "Le mode appareil des outils de développement (F12)", "Imprimer la page", "Changer de navigateur"], answer: 1, explain: "Il simule différentes largeurs." },
    { id: "q10", q: "Quelle règle empêche les images de déborder ?", choices: ["img { width: 2000px; }", "img { max-width: 100%; height: auto; }", "img { display: none; }", "img { float: left; }"], answer: 1, explain: "L'image ne dépasse jamais son conteneur." },
  ],
};
