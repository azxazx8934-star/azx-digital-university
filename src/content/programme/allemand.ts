import { lines, questions, type GermanLesson, type GermanReview } from "./types";

/**
 * Allemand, du début à un niveau proche de A1 : 12 semaines de 5 leçons et un test.
 * Rédigé par Claude, à relire. Exemples choisis pour le projet d'Azx : se présenter, travailler, l'informatique.
 */
function l(title: string, goal: string, words: string, rule: string, qs: string, speak: string): GermanLesson {
  return {
    title,
    goal,
    words: lines(words).map((w) => {
      const [de, fr] = w.split("=");
      return { de: de.trim(), fr: fr.trim() };
    }),
    rule,
    questions: questions(qs),
    speak,
  };
}

export const GERMAN: { theme: string; lessons: GermanLesson[]; review: GermanReview }[] = [
  {
    theme: "Saluer et se présenter",
    lessons: [
      l("Les sons de l'allemand", "Lire à voix haute un mot allemand jamais vu.",
        `ja = oui
nein = non
danke = merci
bitte = s'il te plaît, de rien
gut = bien, bon
schön = beau
das Wasser = l'eau
die Straße = la rue`,
        `L'allemand se lit presque comme il s'écrit : toutes les lettres comptent.

| Lettres | Se dit | Exemple |
| **w** | v | Wasser |
| **v** | f (le plus souvent) | Vater |
| **z** | ts | zehn |
| **ei** | aï | nein |
| **ie** | i long | wie |
| **eu, äu** | oï | neu |
| **sch** | ch français | schön |
| **ß** | ss | Straße |
| **ü** | u français | fünf |
| **u** | ou | gut |

Le **ch** de « ich » est un souffle doux, langue près du palais.`,
        `Comment se dit « ei » en français ? (aï ou i) => aï || ai
Comment se dit « ie » ? (aï ou i) => i
Comment se dit la lettre w ? (v ou ou) => v
Comment se dit la lettre z ? (z ou ts) => ts
Traduis : merci => danke`,
        "Écoute puis répète chaque mot trois fois. Enregistre-toi avec ton téléphone, réécoute, et refais les deux mots les moins réussis."),
      l("Bonjour et au revoir", "Saluer quelqu'un selon l'heure et selon la personne.",
        `Hallo = salut, bonjour
Guten Morgen = bonjour (le matin)
Guten Tag = bonjour (la journée)
Guten Abend = bonsoir
Tschüss = salut (en partant)
Auf Wiedersehen = au revoir
Wie geht's? = comment ça va ?
Mir geht es gut = je vais bien`,
        `**du** = tu (ami, famille, enfant). **Sie** = vous de politesse, toujours avec une majuscule.

- À un ami : « Hallo! Wie geht's? »
- À un client ou un employeur : « Guten Tag! Wie geht es Ihnen? »

En cas de doute, dis **Sie**.`,
        `Il est 8 h, tu salues un employeur => Guten Morgen
Il est 20 h, tu salues un voisin => Guten Abend
Dis au revoir poliment => Auf Wiedersehen
« Tu » se dit => du
« Vous » de politesse se dit (attention à la majuscule) => Sie`,
        "Joue deux dialogues de quatre répliques à voix haute : l'un avec un ami, l'autre avec un employeur."),
      l("Dire son nom", "Te présenter et demander le nom de quelqu'un.",
        `ich = je
du = tu
Sie = vous (politesse)
heißen = s'appeler
der Name = le nom
wer? = qui ?
wie? = comment ?
freut mich = enchanté`,
        `Le verbe change selon la personne. On enlève **-en** et on ajoute la terminaison.

| Personne | heißen | Terminaison |
| ich | heiße | -e |
| du | heißt | -st (ici -t, car il y a déjà ß) |
| Sie | heißen | -en |

« Ich heiße Azx. Wie heißen Sie? » Les noms communs prennent **toujours** une majuscule : der **N**ame.`,
        `Ich ___ Azx. (heißen) => heiße
Wie ___ du? (heißen) => heißt
Wie ___ Sie? (heißen) => heißen
Traduis : enchanté => freut mich
« Nom » se dit : der ___ => Name`,
        "Présente-toi dix fois de suite sans lire : « Guten Tag, ich heiße …. Wie heißen Sie? Freut mich. »"),
      l("Compter de 0 à 20", "Dicter ton numéro de téléphone en allemand.",
        `null = zéro
eins = un
zwei = deux
drei = trois
vier = quatre
fünf = cinq
sechs = six
sieben = sept
acht = huit
neun = neuf
zehn = dix
elf = onze
zwölf = douze`,
        `De 13 à 19 : chiffre + **zehn**. dreizehn (13), vierzehn (14), fünfzehn (15), **sechzehn** (16, sans s), **siebzehn** (17, sans -en), achtzehn (18), neunzehn (19). Puis **zwanzig** (20).

« Meine Telefonnummer ist … » = mon numéro de téléphone est …`,
        `Écris 5 => fünf || fuenf
Écris 12 => zwölf || zwoelf
Écris 16 => sechzehn
Écris 17 => siebzehn
Écris 20 => zwanzig`,
        "Dicte ton numéro de téléphone chiffre par chiffre, puis compte de 0 à 20 et de 20 à 0 sans t'arrêter."),
      l("D'où viens-tu ?", "Dire ton pays, ta ville et tes langues.",
        `kommen aus = venir de
wohnen in = habiter à
sprechen = parler
woher? = d'où ?
wo? = où ?
das Land = le pays
Französisch = le français
Deutsch = l'allemand
ein bisschen = un peu`,
        `Même règle que pour heißen : ich komm**e**, du komm**st**, Sie komm**en**. Ich wohn**e**, du wohn**st**.

« Ich komme aus Niger » (on entend aussi « aus dem Niger »). « Ich wohne in Niamey. »

Attention : **sprechen** change de voyelle avec du : ich spreche, du spr**i**chst.`,
        `Ich ___ aus Niger. (kommen) => komme
Wo ___ du? (wohnen) => wohnst
Ich ___ Französisch. (sprechen) => spreche
Du ___ ein bisschen Deutsch. (sprechen) => sprichst
Traduis « d'où ? » => woher || woher?`,
        "Dis cinq phrases de suite : ton nom, ton pays, ta ville, tes langues, une question à l'autre. C'est le début de l'épreuve orale A1."),
    ],
    review: { title: "Ta première présentation", mission: "Enregistre une présentation de 30 secondes : salutation, nom, pays, ville, langues, au revoir. Garde le fichier dans COURS/ALLEMAND/S01. Tu la compareras à celle de la semaine 12." },
  },
  {
    theme: "Être, avoir et la famille",
    lessons: [
      l("Le verbe sein (être)", "Dire qui tu es et ce que tu fais.",
        `sein = être
er = il
sie = elle, ils ou elles
wir = nous
der Student = l'étudiant
der Entwickler = le développeur
müde = fatigué
neu = nouveau`,
        `**sein** est irrégulier, comme « être » :

| ich bin | wir sind |
| du bist | ihr seid |
| er/sie/es ist | sie/Sie sind |

Pas d'article devant un métier : « Ich bin Entwickler. »`,
        `Ich ___ Student. => bin
Du ___ müde. => bist
Er ___ Entwickler. => ist
Wir ___ neu. => sind
Traduis : je suis développeur => Ich bin Entwickler`,
        "Décris quatre personnes que tu connais avec « Er ist … » ou « Sie ist … »."),
      l("Le verbe haben (avoir)", "Dire ce que tu as.",
        `haben = avoir
die Zeit = le temps
die Arbeit = le travail
das Handy = le téléphone portable
der Computer = l'ordinateur
die Frage = la question
der Hunger = la faim
das Geld = l'argent`,
        `| ich habe | wir haben |
| du hast | ihr habt |
| er/sie/es hat | sie/Sie haben |

« Ich habe eine Frage » (j'ai une question) te servira partout. « Ich habe Hunger » : sans article, comme en français.`,
        `Ich ___ eine Frage. => habe
___ du Zeit? => hast
Sie (elle) ___ Arbeit. => hat
Wir ___ Hunger. => haben
Traduis : j'ai une question => Ich habe eine Frage`,
        "Fais la liste à voix haute de six choses que tu as, avec « Ich habe … »."),
      l("der, die, das", "Apprendre chaque nom avec son article.",
        `der Mann = l'homme
die Frau = la femme
das Kind = l'enfant
der Tisch = la table
die Tür = la porte
das Buch = le livre
das Haus = la maison
die Zeitung = le journal`,
        `L'allemand a trois genres : **der** (masculin), **die** (féminin), **das** (neutre). Le genre ne suit pas le français : *la* table est **der** Tisch.

Quelques règles sûres :
- mots en **-ung, -heit, -keit** : die ;
- mots en **-chen** : das ;
- métiers d'homme en **-er** : der.

« Un » : **ein** Mann, **eine** Frau, **ein** Kind. Écris toujours le mot avec son article.`,
        `___ Tisch (la table) => der
___ Zeitung (le journal) => die
___ Kind (l'enfant) => das
Un homme => ein Mann
Une femme => eine Frau`,
        "Colle ou imagine une étiquette sur dix objets de ta pièce. Dis leur nom avec l'article, en faisant le tour deux fois."),
      l("La famille", "Parler de ta famille.",
        `die Mutter = la mère
der Vater = le père
der Bruder = le frère
die Schwester = la sœur
die Eltern = les parents
der Freund = l'ami
verheiratet = marié
ledig = célibataire`,
        `« Mon, ma » : **mein** devant der et das, **meine** devant die et au pluriel.

- mein Bruder, mein Kind
- meine Schwester, meine Eltern

« Ton, ta » marche pareil : dein, deine. « Votre » (politesse) : Ihr, Ihre.`,
        `___ Bruder (mon) => mein
___ Schwester (ma) => meine
___ Eltern (mes) => meine
___ Vater (ton) => dein
Traduis : ma mère => meine Mutter`,
        "Présente trois personnes de ta famille ou trois amis : prénom, lien, métier. Deux phrases chacun."),
      l("Dire non : nicht et kein", "Nier une phrase correctement.",
        `nicht = ne … pas
kein = pas de, aucun
verstehen = comprendre
leider = malheureusement
das Problem = le problème
richtig = juste
falsch = faux
langsam = lentement`,
        `**kein** nie un nom précédé de « un » ou sans article : « Ich habe **keine** Zeit » (die Zeit, donc keine).

**nicht** nie le reste : « Ich verstehe **nicht**. Das ist **nicht** richtig. »

Phrase de secours à savoir par cœur : « Ich verstehe nicht. Bitte langsam. »`,
        `Ich verstehe ___. => nicht
Ich habe ___ Zeit. (die Zeit) => keine
Das ist ___ Problem. (das Problem) => kein
Das ist ___ richtig. => nicht
Traduis : je ne comprends pas => Ich verstehe nicht`,
        "Réponds non à cinq questions que tu te poses : « Hast du Zeit? Nein, ich habe keine Zeit. »"),
    ],
    review: { title: "Ta fiche d'identité", mission: "Écris huit phrases sur toi et ta famille : nom, origine, ville, métier, famille, ce que tu as, ce que tu n'as pas. Vérifie chaque verbe et chaque majuscule." },
  },
  {
    theme: "L'heure et la journée",
    lessons: [
      l("Compter jusqu'à 1 000", "Dire un prix, un âge ou une année.",
        `einundzwanzig = vingt et un
dreißig = trente
vierzig = quarante
fünfzig = cinquante
sechzig = soixante
siebzig = soixante-dix
achtzig = quatre-vingts
neunzig = quatre-vingt-dix
hundert = cent
tausend = mille`,
        `À partir de 21, on dit **l'unité avant la dizaine** : 24 = vier**und**zwanzig (quatre et vingt).

- 35 = fünfunddreißig
- 148 = hundertachtundvierzig
- 2028 = zweitausendachtundzwanzig

« Ich bin 25 Jahre alt » = j'ai 25 ans (avec **sein**).`,
        `Écris en chiffres : vierunddreißig => 34
Écris en chiffres : siebenundneunzig => 97
Écris en chiffres : zweihundertfünf => 205
Écris 21 en lettres => einundzwanzig
« J'ai 25 ans » : Ich ___ 25 Jahre alt. => bin`,
        "Dis ton âge, le prix de cinq objets et l'année 2028. Recommence plus vite."),
      l("Quelle heure est-il ?", "Lire l'heure et fixer un rendez-vous.",
        `die Uhr = l'horloge, l'heure
Wie spät ist es? = quelle heure est-il ?
halb = la demie (avant l'heure)
Viertel nach = et quart
Viertel vor = moins le quart
um = à (une heure)
heute = aujourd'hui
morgen = demain`,
        `Forme simple, toujours correcte : « Es ist **vierzehn Uhr dreißig** » (14 h 30).

Piège célèbre : **halb drei** = 2 h 30, pas 3 h 30. On compte la moitié vers l'heure suivante.

Pour fixer : « **um** zehn Uhr » = à dix heures.`,
        `halb vier en chiffres (format 3:30) => 3:30 || 3h30 || 3 h 30
Viertel nach fünf en chiffres => 5:15 || 5h15 || 5 h 15
Viertel vor acht en chiffres => 7:45 || 7h45 || 7 h 45
À dix heures : ___ zehn Uhr => um
Demain => morgen`,
        "Dis l'heure maintenant, puis l'heure de cinq moments de ta journée, avec « um … Uhr »."),
      l("Les jours de la semaine", "Donner ton planning de la semaine.",
        `Montag = lundi
Dienstag = mardi
Mittwoch = mercredi
Donnerstag = jeudi
Freitag = vendredi
Samstag = samedi
Sonntag = dimanche
die Woche = la semaine`,
        `**am** + jour : « **am** Montag » = lundi. **am** Morgen = le matin, **am** Abend = le soir, mais **in der** Nacht = la nuit.

Le verbe reste toujours en **deuxième position** :
- Ich **lerne** am Montag Deutsch.
- Am Montag **lerne** ich Deutsch.`,
        `Mercredi => Mittwoch
Lundi (avec la préposition) : ___ Montag => am
Remets dans l'ordre : Am Montag / ich / lerne / Deutsch => Am Montag lerne ich Deutsch
Jeudi => Donnerstag
Le week-end a deux jours : Samstag et ___ => Sonntag`,
        "Raconte ta semaine d'étude : une phrase par jour, en commençant par le jour."),
      l("Ma journée", "Raconter une journée avec des verbes courants.",
        `aufstehen = se lever
frühstücken = prendre le petit-déjeuner
arbeiten = travailler
lernen = apprendre
essen = manger
schlafen = dormir
anfangen = commencer
dann = ensuite`,
        `Certains verbes se coupent en deux. Le préfixe part **à la fin** :

- **auf**stehen : Ich stehe um 6 Uhr **auf**.
- **an**fangen : Der Kurs fängt um 8 Uhr **an**.

« arbeiten » prend un e de plus : du arbeit**est**, er arbeit**et**.`,
        `Ich stehe um sechs Uhr ___. => auf
Er ___ heute. (arbeiten) => arbeitet
Ich ___ Deutsch. (lernen) => lerne
Der Kurs fängt um acht Uhr ___. => an
Ensuite => dann`,
        "Raconte ta journée d'hier au présent, avec six verbes et trois heures précises."),
      l("Fixer un rendez-vous", "Proposer, accepter et refuser un rendez-vous.",
        `der Termin = le rendez-vous
können = pouvoir
passen = convenir
vielleicht = peut-être
einverstanden = d'accord
zu spät = trop tard
das Wochenende = le week-end
bis morgen = à demain`,
        `« Können Sie am Dienstag um 10 Uhr? » = pouvez-vous mardi à 10 h ?
- Oui : « Ja, das passt. »
- Non : « Nein, leider nicht. Geht es am Mittwoch? »

Dans une question fermée, le **verbe vient en premier** : **Haben** Sie Zeit?`,
        `___ Sie am Dienstag? (pouvoir) => können
Ja, das ___. (convenir) => passt
Mets en question : Sie haben Zeit => Haben Sie Zeit? || Haben Sie Zeit
Le rendez-vous : der ___ => Termin
À demain => bis morgen`,
        "Joue un appel : propose un rendez-vous, l'autre refuse, tu proposes un autre jour, il accepte."),
    ],
    review: { title: "Ton agenda en allemand", mission: "Mets ton téléphone en agenda allemand sur papier : sept jours, trois activités par jour avec l'heure. Lis-le ensuite à voix haute en phrases complètes." },
  },
  {
    theme: "Manger et acheter",
    lessons: [
      l("Les aliments", "Nommer ce que tu manges et bois.",
        `das Brot = le pain
der Reis = le riz
das Fleisch = la viande
das Gemüse = les légumes
das Obst = les fruits
die Milch = le lait
der Kaffee = le café
trinken = boire`,
        `**essen** change de voyelle : ich esse, du **isst**, er/sie **isst**. **trinken** est régulier : ich trinke, du trinkst.

« gern » après le verbe = aimer bien : « Ich trinke **gern** Kaffee. » Contraire : « nicht gern ».`,
        `Er ___ Brot. (essen) => isst
Ich ___ Wasser. (trinken) => trinke
Dis que tu aimes boire du lait : Ich trinke ___ Milch. => gern
Le riz : ___ Reis => der
Les légumes : das ___ => Gemüse`,
        "Dis ce que tu manges le matin, à midi et le soir. Ajoute deux choses que tu n'aimes pas."),
      l("L'accusatif : der devient den", "Utiliser le bon article pour l'objet du verbe.",
        `kaufen = acheter
brauchen = avoir besoin de
nehmen = prendre
möchten = vouloir (poli)
der Apfel = la pomme
der Käse = le fromage
die Flasche = la bouteille
das Ei = l'œuf`,
        `Le complément direct du verbe se met à l'**accusatif**. Seul le masculin change :

| Sujet | Objet |
| **der** Apfel | **den** Apfel |
| **ein** Apfel | **einen** Apfel |
| die Flasche | die Flasche |
| das Ei | das Ei |

« Ich kaufe **einen** Apfel und **eine** Flasche Wasser. »`,
        `Ich kaufe ___ Apfel. (un) => einen
Ich nehme ___ Käse. (le) => den
Ich brauche ___ Flasche Wasser. (une) => eine
Ich möchte ___ Ei. (un) => ein
Ich habe ___ Computer. (un, masculin) => einen`,
        "Fais ta liste de courses en huit phrases : « Ich brauche … », « Ich kaufe … »."),
      l("Au magasin", "Demander un prix et payer.",
        `Was kostet das? = combien ça coûte ?
teuer = cher
billig = bon marché
bezahlen = payer
bar = en espèces
die Karte = la carte
der Supermarkt = le supermarché
das Kilo = le kilo`,
        `Un prix : 3,50 € = « drei Euro fünfzig ».

Dialogue type :
- Was kostet das Brot?
- Zwei Euro zwanzig.
- Gut, ich nehme es. Kann ich mit Karte bezahlen?

« Das ist zu teuer » = c'est trop cher.`,
        `Combien ça coûte ? => Was kostet das? || Was kostet das
2,20 € : zwei Euro ___ => zwanzig
Cher => teuer
Payer => bezahlen
Par carte : mit ___ => Karte`,
        "Joue un achat complet : bonjour, deux produits, le prix, le paiement, au revoir."),
      l("Au café ou au restaurant", "Commander poliment.",
        `die Speisekarte = le menu
bestellen = commander
die Rechnung = l'addition
der Tee = le thé
die Suppe = la soupe
ohne = sans
mit = avec
lecker = délicieux`,
        `« **Ich möchte** … » ou « **Ich hätte gern** … » = je voudrais. C'est la forme polie, utilisable partout.

- Ich hätte gern einen Tee **ohne** Zucker.
- Die Rechnung, bitte.

« ohne » veut dire sans, « mit » veut dire avec.`,
        `Je voudrais (poli) : Ich ___ gern einen Tee. => hätte || haette
L'addition : die ___ => Rechnung
Sans viande : ___ Fleisch => ohne
Avec du lait : ___ Milch => mit
Commander => bestellen`,
        "Joue le client et le serveur. Commande un plat sans un ingrédient, une boisson, puis l'addition."),
      l("Le pluriel", "Mettre un nom au pluriel et parler de quantités.",
        `die Äpfel = les pommes
die Eier = les œufs
die Kinder = les enfants
die Bücher = les livres
die Computer = les ordinateurs
viele = beaucoup de
einige = quelques
wie viele? = combien de ?`,
        `Au pluriel, l'article est toujours **die**. La terminaison varie, il faut l'apprendre avec le mot :

| -e | der Tag, die Tage |
| -er (souvent + ¨) | das Buch, die Bücher |
| -n ou -en | die Frage, die Fragen |
| -s | das Handy, die Handys |
| rien | der Computer, die Computer |

Les mots en **-ung** font toujours **-ungen**.`,
        `das Kind, die ___ => Kinder
die Frage, die ___ => Fragen
das Handy, die ___ => Handys
die Zeitung, die ___ => Zeitungen
Combien de livres ? ___ Bücher? => Wie viele`,
        "Décris ta cuisine ou ton bureau avec des quantités : « Ich habe zwei … und viele … »."),
    ],
    review: { title: "Les courses", mission: "Écris un dialogue de dix répliques au marché ou au supermarché, avec deux accusatifs masculins (einen ou den) et deux prix. Joue-le à voix haute." },
  },
  {
    theme: "Le logement et la ville",
    lessons: [
      l("Le logement", "Décrire ton logement.",
        `die Wohnung = l'appartement
das Zimmer = la chambre, la pièce
die Küche = la cuisine
das Bad = la salle de bains
das Bett = le lit
der Stuhl = la chaise
groß = grand
klein = petit`,
        `« **Es gibt** » + accusatif = il y a : « Es gibt **einen** Stuhl und **ein** Bett. »

Pour décrire : « Die Wohnung ist klein, aber schön. » **aber** = mais, **und** = et, **oder** = ou.`,
        `Il y a : Es ___ => gibt
Es gibt ___ Stuhl. (une chaise, masculin) => einen
L'appartement : die ___ => Wohnung
Petit, mais beau : klein, ___ schön => aber
La cuisine : die ___ => Küche || Kueche`,
        "Décris ton logement en six phrases, avec deux « Es gibt »."),
      l("Chercher un logement", "Comprendre une annonce de location.",
        `mieten = louer
die Miete = le loyer
die Kaution = la caution
warm = charges comprises (loyer)
kalt = sans les charges (loyer)
frei = libre
der Vermieter = le propriétaire
ab sofort = dès maintenant`,
        `Exemple d'annonce : « 1-Zimmer-Wohnung, 28 m², 420 € **warm**, Kaution 800 €, **ab sofort frei**. »

- **Warmmiete** : loyer avec les charges et le chauffage.
- **Kaltmiete** : loyer seul, il faut ajouter les charges.

Ne verse jamais d'argent avant d'avoir vu le logement ou signé un contrat vérifié.`,
        `Loyer : die ___ => Miete
Dans l'annonce, quel est le montant de la caution en euros ? => 800
Le loyer comprend-il les charges ? (oui ou non) => oui
Libre => frei
Louer => mieten`,
        "Invente une annonce pour ton logement actuel, puis pose trois questions au propriétaire."),
      l("La ville", "Nommer les lieux importants.",
        `der Bahnhof = la gare
die Bank = la banque
die Apotheke = la pharmacie
das Krankenhaus = l'hôpital
das Rathaus = la mairie
die Schule = l'école
die Firma = l'entreprise
die Post = la poste`,
        `« Wo ist **der** Bahnhof? » = où est la gare ? « Gibt es hier **eine** Apotheke? » = y a-t-il une pharmacie ici ?

Premier geste en arrivant en Allemagne : déclarer son adresse. Cela s'appelle **die Anmeldung** et se fait au bureau des habitants.`,
        `La gare : der ___ => Bahnhof
Où est la banque ? ___ ist die Bank? => Wo
Y a-t-il ici une pharmacie ? Gibt es hier ___ Apotheke? => eine
L'entreprise : die ___ => Firma
L'hôpital : das ___ => Krankenhaus`,
        "Dessine le plan de ton quartier avec six lieux en allemand, puis présente-le."),
      l("Demander son chemin", "Comprendre et donner une direction.",
        `links = à gauche
rechts = à droite
geradeaus = tout droit
die Ampel = le feu
die Kreuzung = le carrefour
weit = loin
in der Nähe = près d'ici
gehen = aller (à pied)`,
        `« **Entschuldigung**, wie komme ich zum Bahnhof? » = excusez-moi, comment aller à la gare ?

- **zum** devant der et das : zum Bahnhof, zum Rathaus
- **zur** devant die : zur Apotheke

Réponse : « Gehen Sie geradeaus, dann links. »`,
        `Wie komme ich ___ Bahnhof? (der) => zum
Wie komme ich ___ Apotheke? (die) => zur
À gauche => links
Tout droit => geradeaus
Ordre poli : ___ Sie rechts. (aller) => gehen`,
        "Explique le trajet de chez toi à la boutique la plus proche, avec quatre étapes."),
      l("Les transports", "Prendre le train ou le bus.",
        `der Zug = le train
der Bus = le bus
das Flugzeug = l'avion
die Fahrkarte = le billet
das Gleis = le quai
fahren = aller (en véhicule)
abfahren = partir
ankommen = arriver`,
        `**fahren** change de voyelle : ich fahre, du f**ä**hrst, er f**ä**hrt.

« **mit dem** Bus, **mit dem** Zug, **mit der** U-Bahn » : après mit, der et das deviennent **dem**, die devient **der**.

« Der Zug fährt um 9 Uhr **ab** und kommt um 11 Uhr **an**. »`,
        `Der Zug ___ um neun Uhr ab. (fahren) => fährt || faehrt
Ich fahre mit ___ Bus. => dem
Ich fahre mit ___ U-Bahn. (die) => der
Er kommt um elf Uhr ___. => an
Le billet : die ___ => Fahrkarte`,
        "Raconte ton voyage imaginaire de Niamey à Berlin : moyens de transport, heures, arrivée."),
    ],
    review: { title: "Arriver dans une ville", mission: "Écris le récit de ton arrivée dans une ville allemande en dix phrases : gare, chemin, logement, prix, premier achat. Utilise au moins deux fois « mit dem » ou « mit der »." },
  },
  {
    theme: "Le travail et les verbes de pouvoir",
    lessons: [
      l("können : savoir et pouvoir", "Dire ce que tu sais faire.",
        `können = pouvoir, savoir faire
programmieren = programmer
schreiben = écrire
lesen = lire
reparieren = réparer
helfen = aider
schon = déjà
noch nicht = pas encore`,
        `| ich kann | wir können |
| du kannst | ihr könnt |
| er/sie kann | sie/Sie können |

Le deuxième verbe va **à la fin**, à l'infinitif : « Ich **kann** HTML **schreiben**. »`,
        `Ich ___ programmieren. => kann
Du ___ lesen. => kannst
Wir ___ helfen. => können || koennen
Remets dans l'ordre : Ich / eine Webseite / kann / schreiben => Ich kann eine Webseite schreiben
Pas encore => noch nicht`,
        "Dis six choses que tu sais faire et trois que tu ne sais « noch nicht »."),
      l("müssen et dürfen", "Parler de règles et d'obligations.",
        `müssen = devoir
dürfen = avoir le droit de
rauchen = fumer
pünktlich = à l'heure
verboten = interdit
der Helm = le casque
tragen = porter
die Pause = la pause`,
        `**müssen** : ich muss, du musst, er muss, wir müssen. **dürfen** : ich darf, du darfst, er darf, wir dürfen.

Piège : « du musst nicht » = tu n'es **pas obligé**. Pour interdire, dis « du **darfst nicht** ».`,
        `Ich ___ pünktlich sein. (devoir) => muss
Hier ___ man nicht rauchen. (avoir le droit) => darf
Wir ___ einen Helm tragen. (devoir) => müssen || muessen
Interdit => verboten
« Du musst nicht kommen » veut dire : tu n'es pas ___ de venir => obligé`,
        "Énonce cinq règles d'un atelier ou d'un bureau : trois obligations, deux interdictions."),
      l("wollen : ton projet", "Expliquer ce que tu veux faire et pourquoi.",
        `wollen = vouloir
das Ziel = le but
die Ausbildung = la formation en entreprise
die Erfahrung = l'expérience
der Beruf = le métier
weil = parce que
nächstes Jahr = l'année prochaine
werden = devenir`,
        `**wollen** : ich will, du willst, er will, wir wollen.

Après **weil**, le verbe conjugué va **tout à la fin** : « Ich lerne Deutsch, weil ich in Deutschland arbeiten **will**. »`,
        `Ich ___ Entwickler werden. (vouloir) => will
La formation en entreprise : die ___ => Ausbildung
Ich lerne Deutsch, weil ich arbeiten ___. (vouloir) => will
Le but : das ___ => Ziel
Parce que => weil`,
        "Explique ton projet en cinq phrases, avec deux « weil ». Cette réponse sera demandée à chaque entretien."),
      l("Les métiers et l'entreprise", "Parler d'un poste de travail.",
        `der Chef = le patron
der Kollege = le collègue
das Büro = le bureau
die Werkstatt = l'atelier
das Gehalt = le salaire
die Stelle = le poste
Vollzeit = à plein temps
Teilzeit = à temps partiel`,
        `Métiers au féminin : on ajoute **-in**. der Entwickler, die Entwickler**in**.

« Was sind Sie von Beruf? » = quel est votre métier ? « Ich arbeite **als** Entwickler **bei** einer Firma. » als = en tant que, bei = chez.`,
        `Ich arbeite ___ Entwickler. (en tant que) => als
Ich arbeite ___ Siemens. (chez) => bei
Une développeuse : eine ___ => Entwicklerin
Le salaire : das ___ => Gehalt
Plein temps => Vollzeit`,
        "Présente ton activité actuelle comme si tu parlais à un employeur : rôle, clients, outils."),
      l("Lire une offre d'emploi", "Repérer l'essentiel d'une offre.",
        `gesucht = recherché
die Bewerbung = la candidature
der Lebenslauf = le CV
die Kenntnisse = les connaissances
das Team = l'équipe
der Vertrag = le contrat
der Beginn = le début
sich bewerben = postuler`,
        `Exemple : « **Azubi Fachinformatiker** (m/w/d) gesucht. Beginn: 1. September. Deutsch B1, gute PC-**Kenntnisse**. Bewerbung mit **Lebenslauf** per E-Mail. »

- **Azubi** : personne en Ausbildung.
- **m/w/d** : ouvert à tous les genres.
- **Fachinformatiker** : métier de l'informatique appris en entreprise.`,
        `Quand commence la formation ? (en français, jour et mois) => 1er septembre || 1 septembre || le 1er septembre
Quel niveau d'allemand est demandé ? => B1
Le CV : der ___ => Lebenslauf
Le contrat : der ___ => Vertrag
Comment s'appelle une personne en Ausbildung ? => Azubi`,
        "Cherche une vraie offre « Ausbildung Fachinformatiker ». Surligne cinq mots connus et note cinq mots nouveaux."),
    ],
    review: { title: "Mon projet professionnel", mission: "Écris dix phrases : ce que tu fais, ce que tu sais faire (können), ce que tu dois apprendre (müssen), ce que tu veux (wollen) et pourquoi (weil). Enregistre-les." },
  },
  {
    theme: "L'allemand de l'informatique",
    lessons: [
      l("Le matériel", "Nommer le matériel informatique.",
        `der Rechner = l'ordinateur
der Bildschirm = l'écran
die Tastatur = le clavier
die Maus = la souris
der Drucker = l'imprimante
das Kabel = le câble
der Speicher = la mémoire
das Gerät = l'appareil`,
        `L'allemand colle les mots. Le **dernier** donne le sens et le genre :

- **der** Speicher + Arbeit : **der** Arbeitsspeicher = la RAM
- **das** Kabel + Netzwerk : **das** Netzwerkkabel = le câble réseau
- **die** Platte + Fest : **die** Festplatte = le disque dur

Lis toujours un long mot en commençant par la fin.`,
        `L'écran : der ___ => Bildschirm
Article de Netzwerkkabel (das Kabel) => das
Article de Druckerkabel => das
La RAM : der ___ => Arbeitsspeicher
Le clavier : die ___ => Tastatur`,
        "Montre chaque pièce de ton poste et dis « Das ist der / die / das … » puis son rôle en trois mots."),
      l("Les actions à l'écran", "Suivre une consigne informatique en allemand.",
        `klicken = cliquer
öffnen = ouvrir
schließen = fermer
speichern = enregistrer
löschen = supprimer
herunterladen = télécharger
suchen = chercher
das Passwort = le mot de passe`,
        `L'**impératif** poli : verbe + Sie. « **Öffnen Sie** die Datei. » À un ami : le verbe sans -en. « **Öffne** die Datei. »

**herunterladen** se coupe : « Laden Sie die Datei **herunter**. »`,
        `Ouvrez le fichier (poli) : ___ Sie die Datei. => öffnen || oeffnen
Enregistrez (poli) : ___ Sie die Datei. => speichern
Laden Sie die Datei ___. => herunter
Supprimer => löschen || loeschen
Le mot de passe : das ___ => Passwort`,
        "Explique à voix haute comment ouvrir, modifier et enregistrer un fichier, en six ordres."),
      l("Décrire une panne", "Expliquer un problème informatique.",
        `funktionieren = fonctionner
kaputt = cassé
der Fehler = l'erreur
die Verbindung = la connexion
abstürzen = planter
neu starten = redémarrer
seit = depuis
plötzlich = soudain`,
        `Structure utile : **quoi**, **depuis quand**, **ce que tu as essayé**.

« Der Drucker funktioniert nicht, **seit** gestern. Ich **habe** den Rechner neu **gestartet**. »

(Le passé avec haben arrive en semaine 9 : retiens cette phrase telle quelle.)`,
        `Der Drucker funktioniert ___. (ne pas) => nicht
Depuis hier : ___ gestern => seit
L'erreur : der ___ => Fehler
La connexion : die ___ => Verbindung
Cassé => kaputt`,
        "Appelle un service d'assistance imaginaire : décris une panne en quatre phrases."),
      l("Parler du Web", "Décrire un site que tu as fait.",
        `die Webseite = la page web
die Datei = le fichier
der Ordner = le dossier
der Benutzer = l'utilisateur
die Schaltfläche = le bouton
entwickeln = développer
testen = tester
die Sprache = la langue, le langage`,
        `Beaucoup de mots anglais passent tels quels : der Browser, der Server, das Formular (formulaire), der Code.

« Ich entwickle Webseiten **mit** HTML und CSS. Die Seite **hat** ein Formular. »

« entwickeln » perd un e : ich entwick**le**.`,
        `Ich ___ Webseiten. (entwickeln) => entwickle
Le fichier : die ___ => Datei
Le dossier : der ___ => Ordner
L'utilisateur : der ___ => Benutzer
Die Seite hat ___ Formular. (un, neutre) => ein`,
        "Présente ta page de la semaine 6 en cinq phrases : ce qu'elle montre, avec quels langages."),
      l("Écrire un e-mail simple", "Écrire un e-mail professionnel court.",
        `Sehr geehrte Damen und Herren = Madame, Monsieur
Mit freundlichen Grüßen = cordialement
der Betreff = l'objet
der Anhang = la pièce jointe
die Antwort = la réponse
senden = envoyer
im Anhang = en pièce jointe
Vielen Dank = merci beaucoup`,
        `Plan d'un e-mail formel :

1. **Betreff** : le sujet en quelques mots.
2. **Sehr geehrte Damen und Herren,** puis minuscule à la ligne suivante.
3. Deux ou trois phrases.
4. **Mit freundlichen Grüßen** et ton nom, sans virgule.

À un ami : « Hallo Anna, … Viele Grüße ».`,
        `L'objet : der ___ => Betreff
En pièce jointe : im ___ => Anhang
Merci beaucoup => Vielen Dank
Mit freundlichen ___ => Grüßen || Grüssen || Gruessen
Envoyer => senden`,
        "Écris un e-mail de cinq lignes pour demander des informations sur une formation."),
    ],
    review: { title: "Le technicien", mission: "Écris puis joue un appel de douze répliques entre un client en panne et toi, technicien : salutation, problème, trois consignes, merci." },
  },
  {
    theme: "Le datif et les personnes",
    lessons: [
      l("Le datif avec mit, bei, zu, von", "Employer le bon article après ces mots.",
        `mit = avec
bei = chez, près de
zu = vers, chez
von = de
nach = après, vers (ville ou pays)
aus = de, hors de
der Kunde = le client
das Projekt = le projet`,
        `Après **aus, bei, mit, nach, seit, von, zu**, toujours le **datif** :

| der | **dem** |
| das | **dem** |
| die | **der** |
| die (pluriel) | **den** + n |

« mit **dem** Kunden, bei **der** Firma, mit **den** Kinder**n** ». (Kunde prend un n en dehors du sujet.)`,
        `bei ___ Firma (die) => der
mit ___ Projekt (das) => dem
von ___ Chef (der) => dem
mit ___ Kindern (pluriel) => den
Vers Berlin : ___ Berlin => nach`,
        "Dis avec qui, chez qui et comment tu travailles, en six phrases au datif."),
      l("mir, dir, Ihnen", "Dire à qui tu donnes ou montres quelque chose.",
        `geben = donner
zeigen = montrer
schicken = envoyer
gefallen = plaire
gehören = appartenir
mir = à moi
dir = à toi
Ihnen = à vous`,
        `« Ich zeige **Ihnen** die Webseite » = je vous montre le site. « Können Sie **mir** helfen? » = pouvez-vous m'aider ? (**helfen** demande le datif.)

« Das gefällt **mir** » = ça me plaît. ihm = à lui, ihr = à elle, uns = à nous.`,
        `Können Sie ___ helfen? (moi) => mir
Ich schicke ___ eine E-Mail. (vous) => Ihnen
Wie gefällt ___ die Seite? (toi) => dir
Das gefällt ___. (moi) => mir
Montrer => zeigen`,
        "Montre ton site à un client imaginaire : trois phrases avec Ihnen et deux questions."),
      l("Où est-ce ? in, auf, unter…", "Situer un objet.",
        `in = dans
auf = sur
unter = sous
neben = à côté de
vor = devant
hinter = derrière
zwischen = entre
an = à, contre`,
        `Question **wo?** (où c'est) : datif. « Der Laptop ist **auf dem** Tisch. »

Question **wohin?** (où ça va) : accusatif. « Ich stelle den Laptop **auf den** Tisch. »

Raccourcis : in dem = **im**, an dem = **am**, in das = **ins**.`,
        `Der Laptop ist auf ___ Tisch. (wo) => dem
Ich stelle den Laptop auf ___ Tisch. (wohin) => den
in dem = => im
Sous => unter
Ich gehe ___ Kino. (in das) => ins`,
        "Décris la place de huit objets dans ta pièce, puis déplace-en deux et dis-le."),
      l("Décrire une personne", "Parler de l'apparence et du caractère.",
        `jung = jeune
alt = vieux
freundlich = aimable
ruhig = calme
fleißig = travailleur
geduldig = patient
lustig = drôle
zuverlässig = fiable`,
        `Après **sein**, l'adjectif ne change jamais : « Sie ist freundlich. Wir sind zuverlässig. »

Pour nuancer : **sehr** (très), **ziemlich** (assez), **nicht so** (pas tellement).`,
        `Très aimable : ___ freundlich => sehr
Fiable => zuverlässig || zuverlaessig
Patient => geduldig
Assez calme : ___ ruhig => ziemlich
Travailleur => fleißig || fleissig`,
        "Cite trois qualités à toi et prouve chacune avec un exemple : « Ich bin geduldig. Ich lerne jeden Tag. »"),
      l("Comparer", "Comparer deux offres, deux outils, deux villes.",
        `besser = mieux, meilleur
mehr = plus
weniger = moins
schneller = plus rapide
größer = plus grand
als = que
genauso = aussi
am besten = le mieux`,
        `On ajoute **-er**, puis **als** : « Berlin ist größ**er als** Bonn. » Souvent la voyelle prend un tréma : alt, **ä**lter. Groß, gr**ö**ßer.

Irréguliers : gut, **besser**, am besten. Viel, **mehr**, am meisten.

Égalité : « genauso groß **wie** ».`,
        `schnell, ___ (plus rapide) => schneller
Berlin ist größer ___ Bonn. => als
gut, ___ (meilleur) => besser
alt, ___ (plus vieux) => älter || aelter
genauso groß ___ Bonn => wie`,
        "Compare téléphone et PC en cinq phrases : prix, vitesse, taille, usage, préférence."),
    ],
    review: { title: "Présenter un projet à un client", mission: "Présente ta page web à un client en dix phrases : ce que tu lui montres (Ihnen), avec quoi elle est faite (mit), pourquoi elle est meilleure (besser als)." },
  },
  {
    theme: "Raconter au passé",
    lessons: [
      l("Le passé avec haben", "Dire ce que tu as fait hier.",
        `gestern = hier
gemacht = fait
gelernt = appris
gearbeitet = travaillé
gekauft = acheté
gespielt = joué
letzte Woche = la semaine dernière
schon einmal = déjà (une fois)`,
        `**haben** conjugué + participe **à la fin**. Verbes réguliers : **ge-** + radical + **-t**.

- machen : ge**mach**t
- lernen : ge**lern**t
- arbeiten : ge**arbeit**et

« Gestern **habe** ich Deutsch **gelernt**. »`,
        `Ich habe Deutsch ___. (lernen) => gelernt
Wir ___ viel gearbeitet. => haben
machen au participe => gemacht
Remets dans l'ordre : Gestern / ich / habe / gearbeitet => Gestern habe ich gearbeitet
Hier => gestern`,
        "Raconte ta journée d'hier avec six participes réguliers."),
      l("Les participes irréguliers", "Utiliser les dix participes les plus courants.",
        `geschrieben = écrit
gelesen = lu
gegessen = mangé
getrunken = bu
gesprochen = parlé
gesehen = vu
genommen = pris
gefunden = trouvé`,
        `Les verbes forts finissent en **-en** et changent souvent de voyelle : schreiben, geschr**ie**ben. Trinken, getr**u**nken.

Il n'y a pas de règle sûre : apprends-les comme des mots. Les verbes en **-ieren** n'ont pas de ge- : programmiert, repariert, funktioniert.`,
        `Ich habe einen Brief ___. (schreiben) => geschrieben
Hast du das Buch ___? (lesen) => gelesen
Ich habe eine App ___. (programmieren) => programmiert
Er hat Wasser ___. (trinken) => getrunken
sehen au participe => gesehen`,
        "Pose-toi cinq questions « Hast du schon einmal …? » et réponds par une phrase complète."),
      l("Le passé avec sein", "Raconter un déplacement.",
        `gegangen = allé (à pied)
gefahren = allé (en véhicule)
gekommen = venu
geflogen = allé en avion
aufgestanden = levé
geblieben = resté
passiert = arrivé (événement)
die Reise = le voyage`,
        `Avec un **déplacement** ou un changement d'état, on prend **sein** : « Ich **bin** nach Dosso **gefahren**. »

Aussi : bleiben (ist geblieben), sein (ist gewesen), passieren (ist passiert).

Verbe coupé : aufstehen, auf**ge**standen.`,
        `Ich ___ nach Hause gegangen. => bin
Er ___ mit dem Bus gefahren. => ist
Was ist ___? (arriver, se passer) => passiert
Ich ___ Reis gegessen. (attention !) => habe
aufstehen au participe => aufgestanden`,
        "Raconte un voyage que tu as vraiment fait, en huit phrases, avec sein et haben."),
      l("war et hatte", "Parler d'un état passé simplement.",
        `ich war = j'étais
ich hatte = j'avais
früher = autrefois
damals = à l'époque
jung = jeune
die Schule = l'école
der Abschluss = le diplôme
das Zeugnis = le bulletin, l'attestation`,
        `Pour être et avoir, l'allemand préfère le passé simple : **ich war, du warst, er war, wir waren** et **ich hatte, du hattest, er hatte, wir hatten**.

« Ich **war** in der Schule und **hatte** gute Noten. »`,
        `Ich ___ gestern müde. (être) => war
Wir ___ keine Zeit. (avoir) => hatten
Du ___ in Niamey. (être) => warst
Le diplôme : der ___ => Abschluss
Autrefois => früher || frueher`,
        "Parle de ton école et de tes premiers projets en six phrases avec war et hatte."),
      l("Raconter son parcours", "Présenter ton expérience dans l'ordre.",
        `zuerst = d'abord
danach = après cela
später = plus tard
seit 2026 = depuis 2026
von … bis = de … à
selbstständig = à son compte
der Auftrag = la commande, la mission
das Ergebnis = le résultat`,
        `Attention : pour une action **qui continue**, l'allemand garde le présent : « Ich **lerne seit 2026** Programmieren. »

Ordre : zuerst, dann, danach, später. Après chacun, le verbe vient tout de suite : « Danach **habe ich** … ».`,
        `Ich ___ seit 2026 Programmieren. (lernen) => lerne
D'abord => zuerst
De lundi à vendredi : von Montag ___ Freitag => bis
À son compte => selbstständig || selbständig || selbststaendig
Remets dans l'ordre : Danach / ich / habe / gearbeitet => Danach habe ich gearbeitet`,
        "Raconte ton parcours en huit phrases datées. C'est la base de ton CV oral."),
    ],
    review: { title: "Mon parcours", mission: "Écris ton parcours de ton école à aujourd'hui en dix phrases : trois dates, deux résultats concrets, le passé avec sein et haben. Range-le dans COURS/ALLEMAND : il servira au CV." },
  },
  {
    theme: "Santé, administration, téléphone",
    lessons: [
      l("Le corps et la douleur", "Dire où tu as mal.",
        `der Kopf = la tête
der Bauch = le ventre
der Rücken = le dos
das Bein = la jambe
die Hand = la main
der Zahn = la dent
wehtun = faire mal
das Fieber = la fièvre`,
        `Deux façons de dire la douleur :

- « Mein Kopf **tut weh**. » (pluriel : Meine Beine **tun weh**.)
- « Ich habe **Kopfschmerzen**. » (mal de tête), Bauchschmerzen, Zahnschmerzen.`,
        `Mein Kopf tut ___. => weh
J'ai mal au ventre : Ich habe ___ => Bauchschmerzen
Meine Beine ___ weh. => tun
Le dos : der ___ => Rücken || Ruecken
La fièvre : das ___ => Fieber`,
        "Décris trois problèmes de santé simples, avec depuis quand."),
      l("Chez le médecin", "Prendre rendez-vous et comprendre un conseil.",
        `der Arzt = le médecin
krank = malade
gesund = en bonne santé
das Medikament = le médicament
dreimal am Tag = trois fois par jour
die Krankenversicherung = l'assurance maladie
der Notfall = l'urgence
sollen = devoir (conseil)`,
        `**sollen** transmet un conseil : « Der Arzt sagt, ich **soll** viel trinken. » ich soll, du sollst, er soll, wir sollen.

Urgences médicales en Allemagne : **112**. L'assurance maladie y est obligatoire.`,
        `Ich ___ viel trinken. (conseil) => soll
Trois fois par jour : ___ am Tag => dreimal
Malade => krank
Numéro des urgences médicales => 112
Le médecin : der ___ => Arzt`,
        "Joue la prise de rendez-vous : nom, problème, jour, heure, remerciement."),
      l("Remplir un formulaire", "Compléter un formulaire administratif.",
        `der Vorname = le prénom
der Nachname = le nom de famille
das Geburtsdatum = la date de naissance
der Geburtsort = le lieu de naissance
die Staatsangehörigkeit = la nationalité
die Adresse = l'adresse
die Unterschrift = la signature
der Ausweis = la pièce d'identité`,
        `Une partie de l'examen A1 demande de remplir un formulaire. Les dates s'écrivent **jour.mois.année** : 05.03.2001.

**geboren** = né : « Ich bin am 5. März 2001 in Niamey geboren. »

**Familienstand** = situation de famille (ledig, verheiratet).`,
        `Le prénom : der ___ => Vorname
Le nom de famille : der ___ => Nachname
Écris le 5 mars 2001 au format allemand => 05.03.2001 || 5.3.2001
La signature : die ___ => Unterschrift
La nationalité : die ___ => Staatsangehörigkeit || Staatsangehoerigkeit`,
        "Dessine un formulaire avec ces huit cases et remplis-le. Ne le publie pas, ce sont tes données personnelles."),
      l("Téléphoner", "Passer un appel simple.",
        `anrufen = appeler
die Nachricht = le message
einen Moment = un instant
zurückrufen = rappeler
buchstabieren = épeler
wiederholen = répéter
am Apparat = à l'appareil
auf Wiederhören = au revoir (téléphone)`,
        `Ouverture : « Guten Tag, **hier ist** Azx. **Kann ich** bitte Frau Müller **sprechen**? »

Secours : « Können Sie das bitte **wiederholen**? » et « Können Sie das **buchstabieren**? »

Au téléphone, on termine par **Auf Wiederhören**.`,
        `Appeler (téléphone) => anrufen
Au revoir au téléphone => Auf Wiederhören || Auf Wiederhoeren
Répéter => wiederholen
Ich ___ Sie morgen an. (rufen) => rufe
Épeler => buchstabieren`,
        "Épelle ton nom et ton adresse e-mail (@ se dit « at », le point se dit « Punkt »), puis joue un appel complet."),
      l("Les lettres officielles", "Comprendre l'idée d'un courrier administratif.",
        `das Amt = l'administration
der Antrag = la demande
die Frist = le délai
bis zum = jusqu'au
die Unterlagen = les documents
bitte beachten = attention, à noter
kostenlos = gratuit
ungültig = non valable`,
        `Méthode en trois questions, sans tout traduire :

1. **Wer?** Qui écrit ?
2. **Was?** Que faut-il faire (souvent avec « bitte » ou « müssen »)?
3. **Bis wann?** Pour quand ?

« Bitte schicken Sie uns die Unterlagen **bis zum 15. Mai**. »`,
        `Dans l'exemple, que faut-il envoyer ? (en français) => les documents || documents || des documents
Avant quel jour de mai ? => 15
Le délai : die ___ => Frist
Gratuit => kostenlos
La demande : der ___ => Antrag`,
        "Écris un court courrier officiel inventé, puis réponds-y en trois phrases."),
    ],
    review: { title: "Une semaine de démarches", mission: "Joue trois scènes sans notes : le rendez-vous chez le médecin, le formulaire au guichet, l'appel à une entreprise. Note les mots qui t'ont manqué et apprends-les demain." },
  },
  {
    theme: "Candidater en Allemagne",
    lessons: [
      l("Le CV allemand", "Structurer un CV d'une page.",
        `persönliche Daten = informations personnelles
die Schulbildung = la scolarité
die Berufserfahrung = l'expérience professionnelle
die Sprachkenntnisse = les langues
Grundkenntnisse = connaissances de base
fließend = couramment
die Muttersprache = la langue maternelle
aktuell = actuel`,
        `Un **Lebenslauf** est un tableau, du plus récent au plus ancien : dates à gauche, faits à droite.

- Persönliche Daten
- Berufserfahrung
- Schulbildung
- Sprachkenntnisse, IT-Kenntnisse

Sois exact : un A1 se dit « Deutsch: A1 ». Un diplôme sans papier se dit, il ne s'invente pas.`,
        `L'expérience professionnelle : die ___ => Berufserfahrung
Couramment => fließend || fliessend
Connaissances de base => Grundkenntnisse
On commence par le plus ___ (récent ou ancien) => récent
La langue maternelle : die ___ => Muttersprache`,
        "Écris ton Lebenslauf au brouillon, avec tes vrais projets et leurs dates."),
      l("La lettre de motivation", "Écrire trois paragraphes utiles.",
        `das Anschreiben = la lettre de motivation
das Interesse = l'intérêt
die Stärke = le point fort
deshalb = c'est pourquoi
bereit = prêt
das Vorstellungsgespräch = l'entretien
ich freue mich auf = je me réjouis de
Ihre Anzeige = votre annonce`,
        `Trois paragraphes courts :

1. Pourquoi ce poste : « **mit großem Interesse** habe ich Ihre Anzeige gelesen. »
2. Ce que tu apportes, avec une preuve.
3. « **Ich freue mich auf** ein Gespräch. »

Après **deshalb**, le verbe suit : « Deshalb **lerne** ich jeden Tag Deutsch. »`,
        `C'est pourquoi => deshalb
Deshalb ___ ich Deutsch. (lernen) => lerne
L'entretien : das ___ => Vorstellungsgespräch || Vorstellungsgespraech
Le point fort : die ___ => Stärke || Staerke
Ich freue mich ___ ein Gespräch. => auf`,
        "Écris ta lettre en huit phrases pour l'offre trouvée en semaine 6."),
      l("L'entretien : les questions", "Répondre aux cinq questions les plus courantes.",
        `Erzählen Sie etwas über sich = parlez-moi de vous
warum? = pourquoi ?
die Schwäche = le point faible
die Zukunft = l'avenir
der Arbeitgeber = l'employeur
lernbereit = prêt à apprendre
wann? = quand ?
sofort = tout de suite`,
        `Prépare une réponse de trois phrases à chacune :

1. Erzählen Sie etwas über sich.
2. Warum möchten Sie bei uns arbeiten?
3. Was sind Ihre Stärken?
4. Was ist Ihre Schwäche?
5. Wann können Sie anfangen?`,
        `Pourquoi ? => warum || warum?
Le point faible : die ___ => Schwäche || Schwaeche
Was sind Ihre ___? (points forts) => Stärken || Staerken
Wann können Sie ___? (commencer) => anfangen
L'employeur : der ___ => Arbeitgeber`,
        "Enregistre tes cinq réponses. Réécoute et refais celle où tu hésites le plus."),
      l("L'entretien : tes questions", "Poser de bonnes questions à l'employeur.",
        `die Aufgabe = la tâche
die Arbeitszeit = le temps de travail
die Probezeit = la période d'essai
der Urlaub = les congés
verdienen = gagner (de l'argent)
im Monat = par mois
welche? = quel, quelle ?
die Überstunden = les heures supplémentaires`,
        `Questions utiles :

- **Welche** Aufgaben habe ich?
- **Wie lange** ist die Probezeit?
- **Wie viele** Tage Urlaub gibt es?
- **Wie hoch** ist das Gehalt?

Demande un contrat écrit avant de payer un voyage. Un employeur sérieux ne te fait pas payer pour t'embaucher.`,
        `La tâche : die ___ => Aufgabe
___ Aufgaben habe ich? (quelles) => Welche
Les congés : der ___ => Urlaub
Par mois : ___ Monat => im
La période d'essai : die ___ => Probezeit`,
        "Joue l'entretien complet dans les deux rôles : cinq questions de l'employeur, trois de toi."),
      l("L'Ausbildung en détail", "Expliquer le système de formation allemand.",
        `der Betrieb = l'entreprise (lieu)
die Berufsschule = l'école professionnelle
dauern = durer
die Prüfung = l'examen
das Lehrjahr = l'année d'apprentissage
die Praxis = la pratique
die Theorie = la théorie
bestehen = réussir (un examen)`,
        `L'**Ausbildung** alterne **Betrieb** (pratique) et **Berufsschule** (théorie). Elle dure souvent deux à trois ans et demi, et l'apprenti est payé.

« Die Ausbildung **dauert** drei Jahre. Ich lerne im Betrieb und in der Berufsschule. »`,
        `L'examen : die ___ => Prüfung || Pruefung
Die Ausbildung ___ drei Jahre. (durer) => dauert
L'école professionnelle : die ___ => Berufsschule
La pratique : die ___ => Praxis
L'apprenti est-il payé ? (oui ou non) => oui`,
        "Explique l'Ausbildung à un ami en six phrases, d'abord en français, puis en allemand."),
    ],
    review: { title: "Ton dossier de candidature", mission: "Mets au propre ton Lebenslauf d'une page et ta lettre de huit phrases. Fais-les relire par ton professeur IA, puis réécris toi-même les phrases corrigées." },
  },
  {
    theme: "Vers l'examen A1",
    lessons: [
      l("Épreuve : parler", "Faire les trois parties de l'oral A1.",
        `sich vorstellen = se présenter
das Hobby = le loisir
das Alter = l'âge
bitten um = demander
das Thema = le thème
die Karte = la carte
fragen = interroger
antworten = répondre`,
        `L'oral A1 dure environ 15 minutes, en groupe :

1. **Te présenter** : Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.
2. **Poser une question** sur un thème tiré au sort et répondre.
3. **Demander quelque chose** : « Können Sie mir bitte einen Stift geben? »`,
        `Se présenter : sich ___ => vorstellen
L'âge : das ___ => Alter
Demande un stylo : Können Sie ___ bitte einen Stift geben? => mir
Thème « Essen » : ___ du gern Reis? (manger) => isst
Répondre => antworten`,
        "Chronomètre-toi : présentation d'une minute, quatre questions sur « Arbeit » et « Essen », trois demandes."),
      l("Épreuve : écrire", "Écrire un message de 30 mots.",
        `Liebe Anna = chère Anna
Lieber Paul = cher Paul
einladen = inviter
die Einladung = l'invitation
mitbringen = apporter
absagen = annuler
schade = dommage
Viele Grüße = bien à toi`,
        `L'épreuve A1 : un formulaire et un court message. La consigne donne trois points : réponds **aux trois**, une phrase chacun.

Chère Anna : **Liebe** Anna (femme), **Lieber** Paul (homme). Termine par « Viele Grüße ».`,
        `Cher Paul : ___ Paul => Lieber
Chère Anna : ___ Anna => Liebe
Inviter => einladen
Combien de points de la consigne faut-il traiter ? => 3 || trois
Dommage => schade`,
        "Écris à un ami : tu ne peux pas venir samedi, explique pourquoi, propose un autre jour. Environ 30 mots, en 10 minutes."),
      l("Épreuve : lire", "Trouver une information sans tout comprendre.",
        `geöffnet = ouvert
geschlossen = fermé
der Eingang = l'entrée
der Ausgang = la sortie
täglich = tous les jours
außer = sauf
kostenlos = gratuit
die Anzeige = l'annonce`,
        `Lis **la question d'abord**, cherche ensuite le mot-clé.

« Bibliothek: **täglich** geöffnet von 9 bis 18 Uhr, **außer** sonntags. Eintritt **kostenlos**. »

Méfie-toi des petits mots qui changent tout : nicht, kein, außer, nur, ab, bis.`,
        `La bibliothèque ouvre-t-elle le dimanche ? (oui ou non) => non
À quelle heure ferme-t-elle ? => 18 h || 18 || 18h || 18 heures
Faut-il payer l'entrée ? (oui ou non) => non
La sortie : der ___ => Ausgang
Sauf => außer || ausser`,
        "Cherche les horaires d'un vrai lieu sur un site allemand et résume-les en trois phrases."),
      l("Épreuve : écouter", "Comprendre une annonce courte.",
        `die Durchsage = l'annonce (haut-parleur)
Achtung = attention
die Verspätung = le retard
Minuten später = minutes plus tard
der Anruf = l'appel
die Mailbox = la messagerie
verstehen = comprendre
noch einmal = encore une fois`,
        `À l'écoute, vise **les nombres, les jours et les lieux**. Note-les pendant que tu écoutes.

« **Achtung** am Gleis 4: Der Zug nach Köln hat zwanzig Minuten **Verspätung**. »

Écoute d'abord sans lire, puis en lisant, puis encore sans lire.`,
        `Sur quel quai ? => 4 || Gleis 4
Combien de minutes de retard ? => 20
Vers quelle ville ? => Köln || Koeln || Cologne
Le retard : die ___ => Verspätung || Verspaetung
Encore une fois => noch einmal`,
        "Regarde deux épisodes du cours vidéo « Nicos Weg » sans sous-titres, puis raconte-les en quatre phrases."),
      l("Examen blanc", "Mesurer ton niveau réel.",
        `der Teil = la partie
die Aufgabe = l'exercice
ankreuzen = cocher
die Lösung = la solution
der Punkt = le point
schaffen = y arriver
die Übung = l'exercice
weiter = plus loin, continuer`,
        `Le Goethe-Institut propose un **modèle d'examen A1 gratuit** sur son site. Fais la partie lecture en 25 minutes ce matin, et l'écriture en 20 minutes, sans aide.

Le Goethe-Institut compte entre **80 et 200 leçons** de 45 minutes pour le A1. Tu en as fait 71 : il est normal de ne pas encore tout réussir.`,
        `La partie : der ___ => Teil
La solution : die ___ => Lösung || Loesung
Cocher => ankreuzen
L'exercice d'entraînement : die ___ => Übung || Uebung
Combien de leçons au minimum pour le A1, selon le Goethe-Institut ? => 80`,
        "Note ton score, puis les trois points les plus faibles. Ils seront au programme des semaines suivantes."),
    ],
    review: { title: "Le chemin parcouru", mission: "Réenregistre ta présentation, cette fois deux minutes sans notes. Écoute celle de la semaine 1 juste après. Écris trois progrès et trois points à travailler avant l'examen A1." },
  },
];
