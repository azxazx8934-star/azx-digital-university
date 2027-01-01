import { lines, questions, type Extra } from "./types";

/**
 * Deuxième matière du jour (35 min) : maths les jours 1 et 3, anglais les jours 2 et 4,
 * sécurité ou IA et pensée critique le jour 5, entreprise le jour 6. Rédigé par Claude, à relire.
 */
function x(dept: Extra["dept"], title: string, goal: string, course: string, qs: string, todo: string): Extra {
  return { dept, title, goal, course, questions: questions(qs), todo: lines(todo) };
}

export const EXTRAS: Extra[][] = [
  // Semaine 1
  [
    x("mat", "Ton test de départ", "Savoir d'où tu dois partir en maths.",
      `Fais ce test **seul, sans calculatrice et sans IA**. Ton score ne juge personne : il dit par où commencer.

- **0 à 4** : les semaines 1 à 4 sont faites pour toi, prends ton temps.
- **5 à 8** : suis le programme normal.
- **9 ou 10** : fais seulement les questions, puis utilise le temps gagné pour l'allemand.`,
      `7 × 8 => 56
144 ÷ 12 => 12
3 + 4 × 5 => 23
−5 + 8 => 3
1/2 + 1/4 (en fraction) => 3/4
25 % de 200 => 50
0,5 × 0,2 => 0,1 || 0.1
Résous x + 7 = 12 : x = => 5
Résous 3x = 21 : x = => 7
2 puissance 5 => 32`,
      `Écris ton score et la date dans ton carnet.
Entoure les deux questions qui t'ont posé le plus de difficultés.`),
    x("ang", "Se présenter en anglais", "Te présenter en cinq phrases.",
      `**to be** : I **am**, you **are**, he/she/it **is**, we/they **are**.

- My name is Azx. I am from Niger.
- I am a student. I am learning web development.
- I speak French and a little English.

« J'ai 25 ans » se dit avec to be : I **am** 25 years old.`,
      `I ___ from Niger. => am
She ___ a developer. => is
They ___ students. => are
J'ai 25 ans : I ___ 25 years old. => am
Traduis : je parle français => I speak French`,
      `Écris ta présentation en cinq phrases.
Dis-la trois fois à voix haute, la dernière sans lire.`),
    x("mat", "L'ordre des calculs", "Calculer une expression sans te tromper d'ordre.",
      `L'ordre est toujours le même, pour toi comme pour un ordinateur :

1. les parenthèses ;
2. les puissances ;
3. × et ÷, de gauche à droite ;
4. + et −, de gauche à droite.

Exemple : 2 + 3 × (4 − 1) = 2 + 3 × 3 = 2 + 9 = **11**.`,
      `10 − 2 × 3 => 4
(10 − 2) × 3 => 24
20 ÷ 4 × 5 => 25
2 + 3² => 11
100 − (20 + 5 × 4) => 60
−3 × 4 + 20 => 8`,
      `Recopie les calculs ratés et souligne l'étape fautive.
Récite la table de 7 et celle de 8 à voix haute.`),
    x("ang", "Le présent des actions", "Décrire ce que tu fais chaque jour.",
      `Présent simple : I **work**, you work, **he works**. Seul he/she/it prend un **-s**.

Négation : I **don't** work, he **doesn't** work (le -s disparaît du verbe). Question : **Do** you work? **Does** he work?`,
      `He ___ every day. (work) => works
I ___ understand. (ne pas) => don't || do not
She ___ like coffee. (ne pas) => doesn't || does not
___ you speak English? => Do
Every day veut dire => chaque jour || tous les jours`,
      `Écris six phrases sur ta journée.
Transforme-en deux en questions et deux en négations.`),
    x("sec", "Des mots de passe solides", "Protéger tes trois comptes les plus importants.",
      `Trois règles suffisent :

1. **Long** : quatre mots sans rapport battent « P@ssw0rd1 ».
2. **Unique** : un site piraté ne doit pas ouvrir tes autres comptes.
3. **Double vérification** : un code en plus du mot de passe (application ou SMS).

Un **gestionnaire de mots de passe** retient tout à ta place. Ton e-mail passe avant tout : il permet de réinitialiser les autres comptes.`,
      `Vaut-il mieux un mot de passe long ou compliqué et court ? => long
Peut-on réutiliser le même partout ? (oui ou non) => non
Quel compte protéger en premier ? => e-mail || email || mail || l'e-mail
Dois-tu donner un code reçu par SMS à quelqu'un qui appelle ? (oui ou non) => non`,
      `Change le mot de passe de ta boîte mail.
Active la double vérification sur ta boîte mail et sur WhatsApp.
Note la date dans ton carnet, jamais les mots de passe.`),
    x("ent", "Observer de vrais problèmes", "Revenir avec dix problèmes observés, pas imaginés.",
      `Une activité commence par un problème que quelqu'un a déjà. Un bon problème est **fréquent**, **coûteux** (argent, temps ou stress) et **mal résolu** aujourd'hui.

Mauvais : « les gens ont besoin d'une application ». Bon : « la vendeuse recopie chaque soir ses commandes WhatsApp dans un cahier, 40 minutes par jour ».`,
      `Combien de critères a un bon problème ? => 3 || trois
« Il faudrait une application » est-il un problème ? (oui ou non) => non`,
      `Observe deux commerces pendant ta journée ou de mémoire.
Écris dix problèmes, avec qui, quand et combien ça coûte.
Entoure les trois plus fréquents.`),
  ],
  // Semaine 2
  [
    x("mat", "Comprendre les fractions", "Lire, simplifier et comparer des fractions.",
      `3/4 veut dire : on coupe en **4** parts égales et on en prend **3**.

**Simplifier** : diviser le haut et le bas par le même nombre. 6/8 = 3/4.

**Comparer** : mettre le même nombre en bas. 2/3 = 8/12 et 3/4 = 9/12, donc 3/4 est plus grand.`,
      `Simplifie 6/8 => 3/4
Simplifie 10/15 => 2/3
Les 3/4 de 200 => 150
Plus grand : 2/3 ou 3/4 ? => 3/4
1/2 en nombre à virgule => 0,5 || 0.5
Simplifie 12/18 => 2/3`,
      `Dessine 3/4 et 2/3 avec deux bandes de même longueur et compare.`),
    x("ang", "Les mots du matériel", "Lire la fiche technique d'un ordinateur en anglais.",
      `| screen | écran |
| keyboard | clavier |
| storage | stockage |
| memory | mémoire |
| core | cœur |
| power supply | alimentation |
| speed | vitesse |
| device | appareil |

« This laptop **has** 8 GB **of** memory and a 512 GB SSD. » GB = Go.`,
      `Écran => screen
Clavier => keyboard
Stockage => storage
This laptop ___ 8 GB of memory. => has
GB se dit en français => Go || gigaoctet || gigaoctets`,
      `Ouvre la fiche d'un ordinateur sur un site anglais.
Recopie cinq lignes et traduis-les.`),
    x("mat", "Calculer avec les fractions", "Additionner et multiplier des fractions.",
      `**Additionner** : même nombre en bas d'abord. 1/2 + 1/3 = 3/6 + 2/6 = **5/6**.

**Multiplier** : haut × haut, bas × bas. 2/3 × 3/5 = 6/15 = **2/5**.

**Diviser** : multiplier par l'inverse. 1/2 ÷ 1/4 = 1/2 × 4/1 = **2**.`,
      `1/2 + 1/3 => 5/6
3/4 − 1/2 => 1/4
2/3 × 3/5 (simplifié) => 2/5
1/2 ÷ 1/4 => 2
1/5 + 2/5 => 3/5
2/3 de 90 => 60`,
      `Invente un problème de partage avec des fractions et résous-le.`),
    x("ang", "Quantités et pluriels", "Demander et donner une quantité.",
      `**How many** + chose qu'on compte : How many files? **How much** + chose qu'on ne compte pas : How much memory? How much money?

**There is** + singulier, **there are** + pluriel : There **are** two ports.

Pluriels à part : child, **children**. Person, **people**.`,
      `How ___ files? => many
How ___ memory? => much
There ___ two ports. => are
There ___ a problem. => is
Pluriel de person => people`,
      `Décris ton PC en six phrases avec there is, there are et it has.`),
    x("ia", "Bien demander à une IA", "Écrire une demande qui donne une réponse utile.",
      `Une demande complète contient quatre éléments :

1. **Contexte** : « je débute en HTML ».
2. **Tâche** : « explique la balise a ».
3. **Limites** : « en dix lignes, sans mot technique ».
4. **Forme** : « avec un exemple et une question pour me tester ».

Pour apprendre, demande un **indice** plutôt que la réponse : « ne me donne pas la solution ».`,
      `Combien d'éléments dans une demande complète ? => 4 || quatre
Pour apprendre, vaut-il mieux demander la solution ou un indice ? => un indice || indice`,
      `Pose d'abord une question vague sur la RAM, puis la même avec les quatre éléments.
Compare les deux réponses et note la différence dans ton carnet.`),
    x("ent", "Parler à un vrai commerçant", "Mener une interview de dix minutes sans rien vendre.",
      `Le but est d'**écouter**. Parle du passé, pas du futur : « racontez-moi la dernière fois que… ».

Questions :
1. Comment se passe une journée de vente ?
2. Qu'est-ce qui vous fait perdre le plus de temps ?
3. La dernière fois, qu'avez-vous fait ?
4. Combien cela vous a-t-il coûté ?

Évite « achèteriez-vous mon application ? » : les gens disent oui par politesse.`,
      `Faut-il présenter ta solution pendant l'interview ? (oui ou non) => non
Vaut-il mieux interroger sur le passé ou sur le futur ? => passé || le passé`,
      `Interroge une personne, en vrai ou par téléphone.
Note ses mots exacts.
Ajoute ou corrige deux problèmes de ta liste.`),
  ],
  // Semaine 3
  [
    x("mat", "Les pourcentages", "Calculer un pourcentage de tête.",
      `« Pour cent » veut dire « sur 100 ». 15 % de 2 000 = 15 ÷ 100 × 2 000 = **300**.

Raccourcis : 10 % = diviser par 10. 5 % = la moitié de 10 %. 25 % = un quart. 50 % = la moitié.

**Trouver un taux** : part ÷ total × 100. 30 sur 120 : 30 ÷ 120 × 100 = **25 %**.`,
      `10 % de 4 500 => 450
15 % de 2 000 => 300
25 % de 800 => 200
5 % de 600 => 30
30 sur 120, en % => 25 || 25 %
18 % de 1 000 => 180`,
      `Calcule la part de tes dépenses de la semaine pour la nourriture et pour Internet.`),
    x("ang", "Les actions sur les fichiers", "Suivre un menu ou un tutoriel en anglais.",
      `| save | enregistrer |
| delete | supprimer |
| rename | renommer |
| folder | dossier |
| file | fichier |
| download | télécharger |
| settings | paramètres |
| click on | cliquer sur |

Un ordre = le verbe seul : **Open** the folder. Interdiction : **Don't** delete this file.`,
      `Enregistrer => save
Dossier => folder
Paramètres => settings
Ne supprime pas ce fichier : ___ delete this file. => Don't || Do not
Télécharger => download`,
      `Mets ton téléphone en anglais pendant 15 minutes.
Note dix mots de menus compris grâce au contexte.`),
    x("mat", "Hausses et remises", "Calculer un prix après hausse ou remise.",
      `**Hausse de 20 %** : multiplier par 1,20. **Remise de 20 %** : multiplier par 0,80.

5 000 F avec 20 % de remise : 5 000 × 0,80 = **4 000 F**.

**Piège** : +20 % puis −20 % ne revient pas au départ. 1 000 × 1,2 × 0,8 = 960.`,
      `5 000 F avec 20 % de remise => 4000 || 4 000
2 000 F augmenté de 10 % => 2200 || 2 200
1 000 F, +20 % puis −20 % => 960
Par combien multiplier pour une remise de 30 % ? => 0,7 || 0.7 || 0,70
Un prix passe de 400 à 500 F : hausse en % => 25 || 25 %`,
      `Relève trois promotions réelles et vérifie le calcul du vendeur.`),
    x("ang", "Décrire l'endroit", "Dire où se trouve un fichier ou un objet.",
      `**in** (dans), **on** (sur), **under** (sous), **next to** (à côté), **between** (entre), **at the top** (en haut), **at the bottom** (en bas), **on the left** (à gauche), **on the right** (à droite).

The file is **in** the folder. The menu is **on the left**.`,
      `The file is ___ the folder. => in
Sous => under
À gauche : on the ___ => left
En haut : at the ___ => top
À côté de => next to`,
      `Décris l'écran d'accueil de ton université en sept phrases.`),
    x("sec", "Reconnaître une arnaque", "Repérer un message piégé en dix secondes.",
      `L'**hameçonnage** (phishing) imite un organisme connu pour te faire cliquer ou donner un code. Cinq signaux :

1. **Urgence** : « votre compte sera bloqué ce soir ».
2. **Gain** ou remboursement inattendu.
3. **Demande de code**, de mot de passe ou d'argent.
4. **Adresse étrange** quand on lit le domaine.
5. **Canal inhabituel** : un ami qui change de numéro.

Réflexe : n'utilise pas le lien. Ouvre toi-même l'application ou appelle le numéro que tu connais.`,
      `Un agent t'appelle et demande ton code PIN Mobile Money. Le donnes-tu ? (oui ou non) => non
Dans paypal.com.verif-compte.net, quel est le vrai domaine ? => verif-compte.net
Un ami demande de l'argent depuis un nouveau numéro. Que fais-tu d'abord : payer ou appeler son ancien numéro ? => appeler son ancien numéro || appeler || l'appeler`,
      `Retrouve deux messages suspects dans ton téléphone et nomme leurs signaux, sans cliquer.
Explique les cinq signaux à une personne de ta famille.`),
    x("ent", "Choisir un seul problème", "Décider, avec des notes, quel problème travailler.",
      `Note chaque problème de 1 à 5 :

- **Fréquence** : chaque jour = 5.
- **Douleur** : argent ou temps perdu.
- **Accès** : connais-tu dix personnes qui l'ont ?
- **Faisable** : avec une page web, un formulaire ou WhatsApp ?

Multiplie les quatre notes. Le plus grand score gagne. Tu pourras changer plus tard, mais tu ne travailles qu'un problème à la fois.`,
      `Score d'un problème noté 5, 4, 3 et 2 => 120
Sur combien de problèmes travailles-tu à la fois ? => 1 || un || un seul`,
      `Note tes dix problèmes dans un tableau.
Écris le gagnant en une phrase : « [qui] perd [combien] quand [situation] ».`),
  ],
  // Semaine 4
  [
    x("mat", "Compter en binaire", "Passer du décimal au binaire et inversement.",
      `Chaque position vaut le double de la précédente : 128, 64, 32, 16, 8, 4, 2, 1.

**Binaire vers décimal** : additionne les positions à 1. 1010 = 8 + 2 = **10**.

**Décimal vers binaire** : prends la plus grande valeur possible, recommence avec le reste. 13 = 8 + 4 + 1 = **1101**.`,
      `1010 en décimal => 10
1111 en décimal => 15
13 en binaire => 1101
6 en binaire => 110
10000 en décimal => 16
Combien de valeurs avec 8 bits ? => 256`,
      `Écris ton âge et le jour de ta naissance en binaire.`),
    x("ang", "Les mots d'Internet", "Comprendre une explication simple du Web en anglais.",
      `| network | réseau |
| server | serveur |
| request | requête |
| link | lien |
| browser | navigateur |
| secure | sécurisé |
| slow | lent |
| to load | charger |

« The browser **sends** a request. The server **sends back** a page. »`,
      `Navigateur => browser
Requête => request
Réseau => network
The browser ___ a request. (send) => sends
Lent => slow`,
      `Explique en six phrases anglaises ce qui se passe quand tu ouvres une page.`),
    x("mat", "Puissances et unités", "Convertir Ko, Mo, Go et estimer un téléchargement.",
      `10³ = 1 000, 10⁶ = un million, 10⁹ = un milliard. 1 Go = 1 000 Mo = 10⁹ octets.

**Temps = taille ÷ vitesse**, dans la même unité. Un fichier de 50 Mo, c'est 400 Mb (× 8). À 20 Mb/s : 400 ÷ 20 = **20 secondes**.`,
      `10³ => 1000 || 1 000
3 Go en Mo => 3000 || 3 000
2 puissance 10 => 1024 || 1 024
50 Mo en mégabits => 400
50 Mo à 20 Mb/s, en secondes => 20
100 Mo à 10 Mb/s, en secondes => 80`,
      `Mesure ta vitesse, puis calcule le temps pour télécharger un film de 1 Go.`),
    x("ang", "Poser des questions", "Poser une question précise quand tu es bloqué.",
      `**What** (quoi), **where** (où), **when** (quand), **why** (pourquoi), **who** (qui), **how** (comment).

Ordre : mot + **do/does** + sujet + verbe : What **does** this button **do**? Avec be : Where **is** the file?

Pour demander poliment : **Could you** help me, please?`,
      `Pourquoi => why
Where ___ the file? => is
What ___ you want? => do
How ___ it work? => does
Poliment : ___ you help me, please? => Could || Can`,
      `Écris huit questions que tu poserais à un développeur américain.`),
    x("phi", "Vérifier une réponse d'IA", "Contrôler une affirmation avant de la croire.",
      `Une IA écrit avec assurance même quand elle se trompe. Elle peut inventer une source, un chiffre ou une fonction. Méthode en trois pas :

1. **Isoler** les affirmations vérifiables : dates, chiffres, noms, liens.
2. **Chercher** chacune à la source officielle, pas dans une autre IA.
3. **Classer** : vrai, faux ou pas trouvé.

« Pas trouvé » ne veut pas dire vrai.`,
      `Une réponse bien écrite est-elle forcément vraie ? (oui ou non) => non
Deux IA d'accord, est-ce une preuve ? (oui ou non) => non
Combien de catégories pour classer ? => 3 || trois`,
      `Demande à une IA cinq faits sur ta ville avec leurs sources.
Vérifie les cinq et écris le score : combien de vrais, de faux, de non trouvés.`),
    x("ent", "Imaginer l'offre la plus simple", "Décrire ton offre en une phrase.",
      `Modèle : **J'aide [qui] à [résultat] grâce à [moyen], sans [ce qu'ils craignent].**

« J'aide les couturières de Niamey à ne plus perdre de commandes grâce à un formulaire WhatsApp, sans rien installer. »

Commence par ce que tu peux livrer **en une semaine**. Le reste attendra un client qui paie.`,
      `L'offre doit-elle parler de technologie ou de résultat ? => résultat || de résultat
En combien de temps dois-tu pouvoir livrer la première version ? => une semaine || 1 semaine`,
      `Écris trois versions de ta phrase.
Lis-les à deux personnes et demande : « que fais-tu comprendre ? ».
Garde celle qu'elles répètent correctement.`),
  ],
  // Semaine 5
  [
    x("mat", "ET, OU, NON", "Dire si une phrase logique est vraie.",
      `- **A ET B** : vrai seulement si les deux sont vrais.
- **A OU B** : vrai si au moins un est vrai.
- **NON A** : l'inverse.

En maths et en programmation, OU accepte aussi **les deux à la fois**. « Thé ou café ? » en français demande souvent d'en choisir un seul : ce n'est pas le même OU.`,
      `vrai ET faux => faux
vrai OU faux => vrai
NON faux => vrai
(vrai ET vrai) ET faux => faux
faux OU (NON faux) => vrai
5 > 3 ET 2 > 4 => faux`,
      `Écris trois règles de ta vie avec ET, OU et NON, par exemple pour sortir le soir.`),
    x("ang", "Raconter au passé", "Dire ce que tu as fait hier.",
      `Passé simple : verbe + **-ed**. I work**ed**, I learn**ed**. Le même pour toutes les personnes.

Irréguliers courants : go, **went**. Do, **did**. Have, **had**. Make, **made**. Write, **wrote**. See, **saw**.

Négation : I **didn't** go (le verbe redevient normal).`,
      `I ___ yesterday. (work) => worked
I ___ a page. (make) => made
go au passé => went
I ___ go. (négation au passé) => didn't || did not
write au passé => wrote`,
      `Raconte ta journée d'hier en huit phrases, dont trois verbes irréguliers.`),
    x("mat", "Les tables de vérité", "Tester toutes les possibilités d'une condition.",
      `Avec 2 conditions, il y a 4 cas. Avec 3, il y en a 8 : on double à chaque fois.

| A | B | A ET B | A OU B |
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

Règle utile : **NON (A ET B)** est pareil que **(NON A) OU (NON B)**.`,
      `Nombre de cas avec 3 conditions => 8
Nombre de cas avec 4 conditions => 16
A vrai, B faux : NON (A ET B) => vrai
A vrai, B vrai : NON (A OU B) => faux
A faux, B faux : (NON A) ET (NON B) => vrai`,
      `Fais la table complète de (A OU B) ET (NON C), soit huit lignes.`),
    x("ang", "Comprendre une consigne d'exercice", "Lire un énoncé de programmation en anglais.",
      `| write a function | écris une fonction |
| returns | renvoie |
| given | à partir de |
| should | doit |
| input / output | entrée / sortie |
| at least | au moins |
| even / odd | pair / impair |
| loop | boucle |

« **Given** a list of numbers, **return** the sum of the **even** numbers. »`,
      `Pair => even
Impair => odd
Au moins => at least
Dans l'exemple, avec 1, 2, 3, 4, quelle est la réponse ? => 6
Boucle => loop`,
      `Traduis l'exemple en français, puis en pseudo-code.
Écris toi-même un énoncé en anglais.`),
    x("sec", "Sauvegarder pour de vrai", "Pouvoir perdre ton téléphone sans perdre tes données.",
      `Règle **3-2-1** : **3** copies, sur **2** supports différents, dont **1** ailleurs que chez toi (un service en ligne par exemple).

Une sauvegarde jamais testée n'est pas une sauvegarde. Le test : **restaurer** un fichier et l'ouvrir.`,
      `3-2-1 : combien de copies en tout ? => 3
Combien ailleurs que chez toi ? => 1
Comment savoir si une sauvegarde marche ? (un verbe) => restaurer || la restaurer || tester`,
      `Copie AZX_FORMATION sur un deuxième support et en ligne.
Supprime un fichier d'essai, puis restaure-le.
Exporte aussi ta progression depuis Paramètres dans cette application.`),
    x("ent", "Étudier trois concurrents", "Savoir ce que tes futurs clients utilisent déjà.",
      `Ton premier concurrent est souvent **le cahier**, WhatsApp ou « rien du tout ». Compare ce qui existe :

| Solution | Prix | Ce que les gens aiment | Ce qui les énerve |

Lis les avis à deux ou trois étoiles : ils disent ce qui manque.`,
      `« Il n'y a aucun concurrent » est-il crédible ? (oui ou non) => non
Quels avis lire en priorité : 5 étoiles ou 2 à 3 étoiles ? => 2 à 3 étoiles || 2 à 3 || 2-3 étoiles`,
      `Remplis le tableau avec trois solutions, dont la solution sans technologie.
Écris la phrase : « Contrairement à …, mon offre … ».`),
  ],
  // Semaine 6
  [
    x("mat", "Des lettres pour des nombres", "Calculer une expression avec des lettres.",
      `Une **variable** est une case qui contient un nombre, comme en programmation. 3x veut dire 3 × x.

Si x = 4 : 3x + 2 = 3 × 4 + 2 = **14**.

**Réduire** : on additionne ce qui se ressemble. 2x + 5x = 7x. Mais 2x + 5 ne se réduit pas.`,
      `x = 4 : 3x + 2 => 14
x = 5 : 2(x + 1) => 12
Réduis 2x + 5x => 7x
Réduis 4a + 3 − a => 3a + 3 || 3a+3
x = −2 : x² => 4`,
      `Écris la formule du prix total de n pains à 250 F et d'une livraison à 500 F. Teste avec n = 4.`),
    x("ang", "Le vocabulaire du HTML", "Lire une page de documentation pour débutants.",
      `| tag | balise |
| heading | titre |
| paragraph | paragraphe |
| attribute | attribut |
| value | valeur |
| nested | imbriqué |
| empty | vide |
| required | obligatoire |

Astuce : lis d'abord les **exemples de code**, puis les titres, puis seulement le texte.`,
      `Balise => tag
Titre => heading
Obligatoire => required
Vide => empty
Imbriqué => nested`,
      `Ouvre la page MDN de l'élément a (lien dans Ressources, MDN).
Lis l'exemple et le premier paragraphe, puis résume en trois phrases françaises.`),
    x("mat", "Résoudre une équation", "Trouver x en gardant l'équilibre.",
      `Une équation est une balance. Ce que tu fais d'un côté, fais-le de l'autre.

2x + 3 = 11
2x = 8 (on enlève 3)
x = 4 (on divise par 2)

**Vérifie toujours** : 2 × 4 + 3 = 11. Juste.`,
      `x + 9 = 15 : x = => 6
5x = 35 : x = => 7
2x + 3 = 11 : x = => 4
3x − 4 = 11 : x = => 5
x/2 = 8 : x = => 16
4x + 1 = 2x + 9 : x = => 4`,
      `Vérifie chaque réponse en remplaçant x dans l'équation de départ.`),
    x("ang", "Ce qui est en train de se passer", "Dire sur quoi tu travailles en ce moment.",
      `**be + -ing** : I **am building** a website. She **is writing** code.

- Habitude : I **work** every day.
- En ce moment : I **am working** now.

Cette phrase revient dans chaque réunion : « I'm working on the contact page. »`,
      `I am ___ a website. (build) => building
She ___ writing. => is
Habitude : I ___ every day. (work) => work
We ___ testing now. => are
write + ing => writing`,
      `Écris un compte rendu de cinq phrases : ce que tu as fait hier, ce que tu fais, ce qui te bloque.`),
    x("phi", "Un argument ou une opinion ?", "Distinguer ce qui est prouvé de ce qui est affirmé.",
      `Un **argument** = une affirmation + une raison + une preuve vérifiable.

- Opinion : « Python est le meilleur langage. »
- Argument : « Python convient à un débutant, car sa syntaxe est courte. Exemple : ce programme tient en une ligne. »

Devant une publicité de formation, demande : quelle preuve ? Sur combien de personnes ? Qui gagne de l'argent si j'y crois ?`,
      `« Cette formation est incroyable » : opinion ou argument ? => opinion
Combien d'éléments dans un argument ? => 3 || trois
« 3 clients connus sur 1 000 inscrits ont réussi » : est-ce une bonne preuve ? (oui ou non) => non`,
      `Prends une publicité qui promet de l'argent facile.
Écris ses affirmations et la preuve donnée pour chacune. Compte celles sans preuve.`),
    x("ent", "Fixer un premier prix", "Calculer un prix qui te paie vraiment.",
      `Trois repères :

1. **Plancher** : (heures × ton tarif horaire) + frais. En dessous, tu perds.
2. **Marché** : ce que les autres demandent.
3. **Valeur** : ce que le client gagne ou économise.

Exemple : 12 h × 1 500 F + 3 000 F de frais = **21 000 F** au minimum. Demande un acompte de 50 % avant de commencer.`,
      `10 h à 2 000 F et 5 000 F de frais : plancher => 25000 || 25 000
Acompte de 50 % sur 40 000 F => 20000 || 20 000
Peut-on vendre sous le plancher longtemps ? (oui ou non) => non`,
      `Calcule le plancher de ton offre.
Écris trois formules : simple, normale, complète, avec le prix de chacune.`),
  ],
  // Semaine 7
  [
    x("mat", "Mettre un problème en équation", "Traduire une phrase en équation.",
      `1. **Choisir x** : ce qu'on cherche.
2. **Traduire** la phrase.
3. **Résoudre**, puis vérifier avec l'histoire.

« Deux articles coûtent 9 000 F. L'un coûte 1 000 F de plus. » x + (x + 1 000) = 9 000, donc 2x = 8 000 et x = **4 000 F**.`,
      `Deux articles pour 9 000 F, l'un coûte 1 000 F de plus. Le moins cher => 4000 || 4 000
Je pense à un nombre, je le double, j'ajoute 6, j'obtiens 20 => 7
3 tickets et 500 F de frais font 2 000 F. Prix du ticket => 500
Un nombre et son triple font 48 => 12`,
      `Invente un problème tiré de ton activité et donne-le à résoudre à ton professeur IA. Vérifie sa réponse.`),
    x("ang", "Le vocabulaire des formulaires", "Écrire les textes d'un formulaire en anglais.",
      `| first name | prénom |
| last name | nom |
| phone number | téléphone |
| submit | envoyer |
| field | champ |
| invalid | non valable |
| please enter | veuillez saisir |
| sign up / log in | s'inscrire / se connecter |

« **Please enter** a valid email address. »`,
      `Prénom => first name
Envoyer un formulaire => submit
Champ => field
Se connecter => log in || login
Veuillez saisir votre nom : Please ___ your name. => enter`,
      `Traduis ton formulaire de contact en anglais, messages d'erreur compris.`),
    x("mat", "La proportionnalité", "Utiliser la règle de trois.",
      `Deux quantités sont proportionnelles si on passe de l'une à l'autre en multipliant toujours par le même nombre.

3 kg coûtent 2 400 F. Pour 5 kg : 2 400 ÷ 3 = 800 F le kilo, puis 800 × 5 = **4 000 F**.

Passe toujours par **l'unité** : tu te tromperas moins.`,
      `3 kg coûtent 2 400 F. 5 kg => 4000 || 4 000
4 pages en 2 h. 10 pages, en heures => 5
Une image 800 × 600 réduite à 400 de large : hauteur => 300
6 personnes, 900 g de riz. 4 personnes, en g => 600`,
      `Calcule le temps qu'il te faudra pour finir les séances restantes à ton rythme réel.`),
    x("ang", "Demander et proposer", "Écrire une demande polie.",
      `Du plus direct au plus poli : **Can you** … ? **Could you** … ? **Would you mind** + -ing … ?

- Could you send me the logo, please?
- Would you like a demo? = voulez-vous une démonstration ?
- I would like to … = je voudrais …`,
      `___ you send me the file, please? (poli) => Could
Je voudrais : I ___ like => would
Would you ___ a demo? => like
Would you mind ___ the page? (check) => checking`,
      `Écris un message de quatre lignes pour demander à un client son logo et ses textes.`),
    x("sec", "Mises à jour et autorisations", "Réduire ce que tes applications savent de toi.",
      `Une **mise à jour** ferme souvent une porte connue des pirates. Retarder, c'est laisser la porte ouverte.

Une **autorisation** (micro, position, contacts) doit avoir une raison. Une lampe de poche n'a pas besoin de tes contacts.

N'installe que depuis la boutique officielle ou le site de l'éditeur. Un logiciel piraté contient souvent un passager.`,
      `Une calculatrice demande tes contacts. Acceptes-tu ? (oui ou non) => non
Une mise à jour de sécurité : maintenant ou dans six mois ? => maintenant`,
      `Mets à jour ton téléphone, ton PC et ton navigateur.
Passe en revue les autorisations de dix applications et retire celles sans raison.
Supprime trois applications inutiles.`),
    x("ent", "Écrire un message qui obtient une réponse", "Rédiger un message de contact court et honnête.",
      `Cinq lignes au maximum :

1. Bonjour + prénom ou nom du commerce.
2. **Un détail vrai** sur eux, qui prouve que tu as regardé.
3. Le problème que tu as observé.
4. Ce que tu proposes de montrer, gratuitement et vite.
5. Une question facile : « Je vous montre mardi ou jeudi ? »

Jamais de fausse promesse, jamais le même message envoyé à cent personnes.`,
      `Nombre maximum de lignes => 5 || cinq
Faut-il finir par une question ? (oui ou non) => oui`,
      `Écris trois messages pour trois vrais commerces.
Lis-les à voix haute et coupe chaque mot inutile.
Garde-les : tu les enverras en semaine 9.`),
  ],
  // Semaine 8
  [
    x("mat", "Périmètres et aires", "Calculer la taille réelle d'un élément.",
      `Rectangle : périmètre = 2 × (L + l), aire = L × l. Disque : aire = π × r², avec π ≈ 3,14.

En CSS, la place prise = contenu + padding + bordure + marge, **des deux côtés**. Largeur 200, padding 10, bordure 1, marge 5 : 200 + 20 + 2 + 10 = **232**.`,
      `Aire d'un rectangle 8 × 5 => 40
Périmètre d'un rectangle 8 × 5 => 26
Largeur 200, padding 10, bordure 1, marge 5 : total => 232
Trois cartes de 300 px et deux espaces de 20 px => 940
Aire d'un disque de rayon 10 (π = 3,14) => 314`,
      `Calcule la largeur de chaque carte pour en mettre quatre dans 1 200 px avec 20 px entre elles. (Réponse : 285.)`),
    x("ang", "Décrire un design", "Parler d'une page avec les bons mots.",
      `| layout | mise en page |
| background | fond |
| font | police |
| bold | gras |
| spacing | espacement |
| border | bordure |
| shadow | ombre |
| rounded | arrondi |

L'adjectif vient **avant** le nom et ne prend jamais de -s : two **blue** buttons.`,
      `Fond => background
Police d'écriture => font
Deux boutons bleus : two ___ => blue buttons
Ombre => shadow
Mise en page => layout`,
      `Décris ta carte de présentation en huit phrases anglaises.`),
    x("mat", "Lire des données", "Lire un graphique sans se faire tromper.",
      `Avant de croire un graphique, regarde :

1. **L'axe vertical** commence-t-il à zéro ? Sinon, une petite différence paraît énorme.
2. **L'unité** et la période.
3. **Le total** : 50 % de 4 personnes, ce n'est que 2 personnes.

Passer de 98 à 100, c'est une hausse d'environ 2 %, même si la barre paraît double.`,
      `50 % de 4 personnes => 2
De 200 à 300 ventes : hausse en % => 50 || 50 %
De 50 à 40 : baisse en % => 20 || 20 %
Un axe qui commence à 90 exagère-t-il les différences ? (oui ou non) => oui`,
      `Trouve un graphique dans un article ou une publicité et fais-lui passer les trois contrôles.`),
    x("ang", "Comparer", "Comparer deux versions ou deux outils.",
      `Mot court : **-er than**. fast**er than**. Mot long : **more** … than. **more** expensive than.

Irréguliers : good, **better**. Bad, **worse**.

Le plus : **the** fast**est**, **the most** expensive, **the best**.`,
      `fast : this page is ___ than the old one => faster
expensive : ___ expensive than => more
good, comparatif => better
Le meilleur => the best || best
bad, comparatif => worse`,
      `Compare deux téléphones en six phrases.`),
    x("phi", "Les pièges de ton cerveau", "Reconnaître trois biais dans tes propres décisions.",
      `Un **biais** est un raccourci de pensée qui trompe.

- **Confirmation** : tu cherches seulement ce qui te donne raison.
- **Survivant** : tu vois ceux qui ont réussi, pas les milliers qui ont échoué.
- **Coût perdu** : tu continues parce que tu as déjà payé.

Remède : cherche **une raison sérieuse d'avoir tort** avant de décider.`,
      `« Il a arrêté l'école et il est milliardaire, donc je vais faire pareil » : quel biais ? => survivant || biais du survivant || le survivant
« J'ai déjà payé la formation, je continue même si elle est mauvaise » : quel biais ? => coût perdu || cout perdu || coûts perdus
Tu ne lis que les avis favorables à ton idée : quel biais ? => confirmation || biais de confirmation`,
      `Écris trois raisons sérieuses pour lesquelles ton offre pourrait échouer.
Pour chacune, note comment le vérifier à bas prix cette semaine.`),
    x("ent", "Préparer une démonstration", "Avoir quelque chose à montrer en deux minutes.",
      `Un commerçant croit ce qu'il voit. Prépare **une page réaliste**, avec le type de commerce que tu vises, sur ton téléphone.

Déroulé :
1. Le problème, avec ses mots (20 s).
2. La page en action (60 s).
3. Ce que ça change pour lui (20 s).
4. La question : « qu'est-ce qui vous manquerait ? » (20 s).

Dis clairement que c'est un exemple, pas son vrai site.`,
      `Durée totale en secondes => 120
Faut-il dire que c'est un exemple ? (oui ou non) => oui`,
      `Transforme ta carte de la semaine en exemple pour un commerce.
Répète la démonstration trois fois avec un chronomètre.`),
  ],
  // Semaine 9
  [
    x("mat", "Se repérer dans un plan", "Placer un point et calculer un déplacement.",
      `Un point a deux coordonnées : **(x ; y)**. Sur un écran, le zéro est **en haut à gauche** et y augmente **vers le bas**, à l'inverse des maths.

Distance entre deux points : √(écart x² + écart y²). De (0 ; 0) à (3 ; 4) : √(9 + 16) = √25 = **5**.`,
      `Distance de (0 ; 0) à (3 ; 4) => 5
√81 => 9
Centre d'un écran de 1 280 × 720 : x = => 640
Centre du même écran : y = => 360
Distance de (1 ; 1) à (7 ; 9) => 10`,
      `Dessine l'écran de ton téléphone à l'échelle et note les coordonnées de trois éléments.`),
    x("ang", "Parler du futur", "Annoncer ce que tu vas livrer.",
      `- Décision ou promesse : **will**. I **will** send it tomorrow.
- Projet déjà prévu : **going to**. I am **going to** add a form.

Contraire : I **won't**. Délais : **by** Friday = vendredi au plus tard. **in** two days = dans deux jours.`,
      `I ___ send it tomorrow. => will || 'll
Vendredi au plus tard : ___ Friday => by
I am ___ to add a form. => going
Négation de will => won't || will not
Dans deux jours : ___ two days => in`,
      `Écris le plan de livraison d'un petit site en six phrases, avec trois délais.`),
    x("mat", "Diviser l'écran", "Calculer des colonnes et des proportions.",
      `Largeur d'une colonne = (largeur totale − espaces) ÷ nombre de colonnes. Avec 3 colonnes il y a **2** espaces.

1 000 px, 3 colonnes, 20 px d'espace : (1 000 − 40) ÷ 3 = **320 px**.

**fr** partage ce qui reste : avec 1fr 2fr sur 900 px, on a 300 et 600.`,
      `1 000 px, 3 colonnes, espaces de 20 px => 320
4 colonnes : combien d'espaces ? => 3
900 px en 1fr 2fr : la grande => 600
50 % de 375 px => 187,5 || 187.5
1.5 rem si 1 rem = 16 px, en px => 24`,
      `Vérifie deux de tes calculs dans l'inspecteur de ta page.`),
    x("ang", "Lire un message d'erreur", "Comprendre les erreurs courantes d'un outil.",
      `| not found | introuvable |
| unexpected | inattendu |
| missing | manquant |
| undefined | non défini |
| failed to | n'a pas réussi à |
| already exists | existe déjà |
| permission denied | accès refusé |
| is not a function | n'est pas une fonction |

Lis dans cet ordre : **le type**, **le mot entre guillemets**, **le numéro de ligne**.`,
      `Manquant => missing
Introuvable => not found
« Unexpected token » : unexpected veut dire => inattendu
Accès refusé => permission denied
Dans « Error at line 12 », quelle ligne regarder ? => 12`,
      `Provoque trois erreurs dans ta page ou ta console, recopie-les et traduis-les.`),
    x("sec", "Protéger les données des autres", "Savoir quoi demander, et quoi ne pas demander, dans un formulaire.",
      `Le jour où tu fais un site pour un client, tu deviens responsable des données de **ses** clients.

1. **Le minimum** : ne demande que ce qui sert vraiment.
2. **Prévenir** : dis pourquoi et pour combien de temps.
3. **Protéger** : HTTPS, accès limité, jamais dans une feuille publique.
4. **Effacer** quand ce n'est plus utile.

Jamais de code de carte ou de mot de passe dans un formulaire fait maison.`,
      `Une livraison de repas a-t-elle besoin de la date de naissance ? (oui ou non) => non
Combien de règles ci-dessus ? => 4 || quatre
Peut-on demander un code de carte dans ton formulaire ? (oui ou non) => non`,
      `Relis ton formulaire de commande et supprime tout champ sans raison.
Ajoute une phrase qui explique l'usage des données.`),
    x("ent", "Lancer ta prospection", "Contacter cinq vrais commerces : ton entreprise réelle démarre.",
      `C'est le début du troisième mois : on passe du cahier au terrain. Objectif : **cinq contacts par semaine**, notés dans un tableau.

| Date | Commerce | Message | Réponse | Prochaine étape |

Sur cinq contacts, zéro réponse est courant. Ce qui compte : le nombre de contacts, et une relance polie après trois jours. Une seule relance.`,
      `Contacts par semaine => 5 || cinq
Nombre de relances => 1 || une || une seule
Relance après combien de jours ? => 3 || trois`,
      `Crée le tableau de suivi.
Adapte puis envoie tes trois messages de la semaine 7, et deux nouveaux.
Écris dans ton carnet ce que tu ressens avant et après : c'est normal d'hésiter.`),
  ],
  // Semaine 10
  [
    x("mat", "Les fonctions", "Calculer l'image d'un nombre par une fonction.",
      `Une **fonction** est une machine : un nombre entre, un nombre sort. f(x) = 2x + 1. f(3) = 2 × 3 + 1 = **7**.

En JavaScript, c'est la même idée :

\`\`\`
function f(x) { return 2 * x + 1; }
\`\`\`

Une même entrée donne toujours une seule sortie.`,
      `f(x) = 2x + 1 : f(3) => 7
f(x) = 2x + 1 : f(0) => 1
f(x) = x² : f(−3) => 9
f(x) = 2x + 1 : pour quel x a-t-on f(x) = 11 ? => 5
Livraison p(d) = 500 + 100d : p(8) => 1300 || 1 300`,
      `Écris la fonction du prix de ton offre selon le nombre de pages. Teste trois valeurs.`),
    x("ang", "Parler de ton code", "Expliquer ligne par ligne un petit script.",
      `| declare | déclarer |
| assign | affecter |
| call | appeler |
| string | texte |
| bug / fix | erreur / corriger |
| run | exécuter |
| comment | commentaire |
| output | résultat |

« **First**, I declare a variable. **Then**, I call the function. **Finally**, it prints the result. »`,
      `Exécuter => run
Corriger => fix
Ensuite => then
Texte (type de donnée) => string
Enfin => finally`,
      `Explique ta calculatrice en anglais, à voix haute, en huit phrases.`),
    x("mat", "Droites et évolution", "Lire une évolution régulière sur un graphique.",
      `f(x) = **a**x + **b** donne une droite. **b** : le départ (x = 0). **a** : de combien on monte à chaque pas.

Épargne : 20 000 F au départ, 15 000 F par mois. f(x) = 15 000x + 20 000. Après 6 mois : **110 000 F**.`,
      `f(x) = 15000x + 20000 : f(6) => 110000 || 110 000
Dans f(x) = 3x + 5, le point de départ => 5
Dans f(x) = 3x + 5, la hausse à chaque pas => 3
Départ 0, 25 000 F par mois : mois pour 200 000 F => 8`,
      `Trace la droite de ton épargne pour ton voyage, de maintenant à fin 2028.
Calcule combien mettre de côté chaque mois pour ajouter 600 000 F.`),
    x("ang", "Lire une petite documentation", "Trouver seul comment utiliser une fonction.",
      `Une page de documentation a toujours le même plan : **Syntax** (comment l'écrire), **Parameters** (ce qu'on donne), **Return value** (ce qu'on reçoit), **Examples**.

Ordre de lecture d'un débutant : Examples, puis Return value, puis Parameters.

**optional** = facultatif. **deprecated** = à ne plus utiliser.`,
      `Ce que la fonction renvoie : Return ___ => value
Facultatif => optional
À ne plus utiliser => deprecated
Par quelle partie commencer ? => Examples || exemples`,
      `Cherche toUpperCase et Math.round dans la documentation MDN.
Écris un exemple à toi pour chacune et exécute-le.`),
    x("ia", "Coder avec l'IA sans tricher", "Utiliser l'IA pour progresser, pas pour recopier.",
      `Ton accord de départ : l'aide diminue à mesure que tu progresses. Ce mois-ci :

1. **15 minutes seul** d'abord, toujours.
2. Puis un **indice**, pas la solution.
3. Tout code reçu doit être **expliqué ligne par ligne** par toi.
4. Le lendemain, réécris-le **sans regarder**.

Si tu ne peux pas l'expliquer, il n'est pas à toi. En entretien, cela se voit en deux minutes.`,
      `Combien de minutes seul avant de demander ? => 15
Que demandes-tu en premier : un indice ou la solution ? => un indice || indice
Peux-tu rendre du code que tu ne comprends pas ? (oui ou non) => non`,
      `Demande à l'IA un script de dix lignes sur un thème d'hier.
Écris un commentaire au-dessus de chaque ligne, puis fais vérifier tes explications.`),
    x("ent", "Mener un rendez-vous", "Conduire un échange avec un client intéressé.",
      `1. **Écouter** (70 % du temps) : sa situation, ses mots.
2. **Reformuler** : « si je comprends bien, vous perdez… ».
3. **Montrer** la démonstration.
4. **Proposer** une formule, un prix, un délai, puis **se taire**.
5. **Fixer** la suite avant de partir : date et action.

« C'est trop cher » veut souvent dire « je ne vois pas encore ce que j'y gagne ». Demande : « par rapport à quoi ? ».`,
      `Part du temps à écouter, en % => 70 || 70 %
Après avoir donné ton prix, que fais-tu : tu te tais ou tu baisses ? => je me tais || me taire || se taire || tu te tais`,
      `Joue le rendez-vous avec un ami ou ton professeur IA dans le rôle d'un client difficile.
Envoie tes cinq contacts de la semaine et mets le tableau à jour.`),
  ],
  // Semaine 11
  [
    x("mat", "Moyenne et médiane", "Choisir le bon résumé d'une série.",
      `**Moyenne** : total ÷ nombre. **Médiane** : la valeur du milieu, une fois rangées.

Salaires : 50, 60, 60, 70, 760. Moyenne = 200, médiane = **60**. Une seule valeur extrême suffit à tirer la moyenne.

Quand on te donne un « revenu moyen », demande la médiane.`,
      `Moyenne de 10, 12, 17 => 13
Médiane de 3, 9, 4, 1, 7 => 4
Moyenne de 50, 60, 60, 70, 760 => 200
Médiane de 50, 60, 60, 70, 760 => 60
Médiane de 2, 4, 6, 8 => 5`,
      `Calcule la moyenne et la médiane de tes quiz depuis le début.`),
    x("ang", "Écrire à un client", "Écrire un e-mail professionnel en anglais.",
      `| Dear Mr Smith, / Hello Anna, | ouverture |
| I am writing to … | je vous écris pour … |
| Please find attached … | ci-joint … |
| Let me know if … | dites-moi si … |
| Best regards, | cordialement |

Un e-mail = **un sujet**. La demande arrive dans les deux premières phrases.`,
      `Cordialement => Best regards
Please find ___ the quote. (ci-joint) => attached
I am writing ___ ask a question. => to
Let me ___ if you have questions. => know`,
      `Écris un e-mail de six lignes qui envoie un devis et demande une réponse avant vendredi.`),
    x("mat", "Les probabilités", "Calculer une chance simple.",
      `Probabilité = cas favorables ÷ cas possibles, entre 0 et 1.

- Un dé, faire 6 : 1/6.
- **Deux événements indépendants ET** : on multiplie. Deux fois pile : 1/2 × 1/2 = 1/4.
- **Au moins un** : 1 − (aucun).

Prospection : si 1 personne sur 10 répond, sur 20 messages tu attends **2** réponses, en moyenne seulement.`,
      `Faire pile (en fraction) => 1/2
Deux fois pile (en fraction) => 1/4
Un nombre pair avec un dé (simplifié) => 1/2
1 réponse sur 10 : réponses attendues sur 40 messages => 4
Au moins une fois pile en deux lancers (en fraction) => 3/4`,
      `Lance une pièce 40 fois, note les résultats et compare à la théorie.`),
    x("ang", "Un appel avec un client", "Tenir un appel de deux minutes.",
      `- Can you hear me? = m'entendez-vous ?
- Could you **repeat** that, please?
- Let me **check** and get back to you. = je vérifie et je reviens vers vous.
- What is your **budget**? What is the **deadline**?
- Thank you for your time.

Ne dis jamais oui à quelque chose que tu n'as pas compris : reformule.`,
      `Répéter => repeat
Date limite => deadline
Let me ___ and get back to you. (vérifier) => check
M'entendez-vous ? Can you ___ me? => hear`,
      `Joue l'appel à voix haute dans les deux rôles et enregistre-le.`),
    x("sec", "Que faire si tu es piraté", "Avoir un plan écrit avant que ça arrive.",
      `Dans l'ordre, sans paniquer :

1. **Couper** : déconnecte l'appareil suspect.
2. **Changer** les mots de passe depuis un **autre** appareil, l'e-mail d'abord.
3. **Fermer** les sessions ouvertes ailleurs.
4. **Prévenir** : opérateur ou banque si de l'argent est en jeu, puis tes contacts.
5. **Garder les preuves** : captures, dates, numéros.

Ne paie pas un maître chanteur : rien ne garantit qu'il s'arrêtera.`,
      `Quel mot de passe changer en premier ? => e-mail || email || mail || celui de l'e-mail
Depuis l'appareil suspect ou un autre ? => un autre || autre
Faut-il effacer les messages de l'escroc ? (oui ou non) => non`,
      `Écris ton plan sur une feuille, avec le numéro de ton opérateur et de ta banque.
Range-la là où tu la trouveras sans téléphone.
Regarde la liste des appareils connectés à ton e-mail et ferme les inconnus.`),
    x("ent", "Faire un devis", "Écrire un devis clair d'une page.",
      `Un devis contient : tes coordonnées et celles du client, la date et la durée de validité, **ce qui est inclus**, **ce qui n'est pas inclus**, le prix, l'acompte, le délai, et la signature « bon pour accord ».

La ligne « non inclus » évite la plupart des disputes : nombre de corrections, photos, nom de domaine, entretien.`,
      `Devis de 60 000 F, acompte de 40 % => 24000 || 24 000
Reste à payer => 36000 || 36 000
Faut-il écrire ce qui n'est pas inclus ? (oui ou non) => oui`,
      `Écris le modèle de devis de ton offre, prêt à remplir.
Envoie tes cinq contacts de la semaine et fais tes relances.`),
  ],
  // Semaine 12
  [
    x("mat", "Marge et seuil de rentabilité", "Savoir à partir de combien de ventes tu gagnes.",
      `**Marge par vente** = prix − coût de cette vente. **Seuil** = frais fixes ÷ marge.

Frais fixes 30 000 F par mois, prix 8 000 F, coût 2 000 F : marge 6 000 F, seuil = 30 000 ÷ 6 000 = **5 ventes**. La sixième commence à te payer.`,
      `Prix 8 000, coût 2 000 : marge => 6000 || 6 000
Frais fixes 30 000 et marge 6 000 : seuil => 5
Bénéfice avec 9 ventes dans cet exemple => 24000 || 24 000
Marge de 6 000 sur un prix de 8 000, en % => 75 || 75 %`,
      `Calcule le seuil de ton offre avec tes vrais chiffres.`),
    x("ang", "Présenter un projet", "Présenter ton site en deux minutes.",
      `Plan :
1. **Hello**, I'm Azx. Today I'm going to show you my project.
2. **The problem**: many students …
3. **The solution**: this page lets you …
4. **How I built it**: with HTML, CSS and JavaScript.
5. **What I learned**: … **Thank you. Any questions?**

« lets you » + verbe = te permet de.`,
      `Je vais te montrer : I'm ___ to show you => going
It ___ you track your tasks. (permettre) => lets
Des questions ? => Any questions? || Any questions
I built it ___ JavaScript. => with`,
      `Écris la présentation de ton projet final, puis dis-la trois fois.`),
    x("mat", "Test d'arrivée", "Mesurer tes progrès depuis le premier jour.",
      `Mêmes conditions qu'au premier jour : seul, sans calculatrice, sans IA. Compare avec ton score de la semaine 1.

Sous 7 sur 10, on reprend les thèmes ratés avant d'avancer. C'est un gain de temps, pas un retard.`,
      `8 − 2 × 3 => 2
2/3 + 1/6 (simplifié) => 5/6
15 % de 400 => 60
3 000 F avec 25 % de remise => 2250 || 2 250
Résous 4x − 5 = 15 : x = => 5
1101 en décimal => 13
f(x) = 3x − 2 : f(4) => 10
vrai ET (faux OU vrai) => vrai
Médiane de 8, 2, 5 => 5
Deux fois pile (en fraction) => 1/4`,
      `Écris les deux scores côte à côte dans ton carnet.
Note les thèmes à reprendre au début du mois 4.`),
    x("ang", "Ton profil en anglais", "Écrire la présentation de ton profil freelance.",
      `Quatre phrases suffisent :

1. Who you help: « I build simple websites for small businesses. »
2. Proof: « I made … »
3. Skills: HTML, CSS, JavaScript.
4. Next step: « Send me a message. »

Écris ce qui est vrai. « **Junior** web developer » est honnête et accepté.`,
      `Débutant, pour un développeur => junior
Petites entreprises : small ___ => businesses || business
I ___ simple websites. (construire) => build
Envoie-moi un message : ___ me a message. => Send`,
      `Écris ton profil en anglais et en français.
Fais-le relire par ton professeur IA, puis corrige-le toi-même.`),
    x("phi", "Faire un bilan honnête", "Décider de la suite avec des faits.",
      `Trois colonnes : **ce que je sais refaire seul**, **ce que je comprends mais ne sais pas refaire**, **ce que je ne comprends pas**.

Ensuite, regarde les faits : séances faites, quiz, heures réelles, contacts envoyés. Ce que tu ressens compte, mais ne remplace pas ces chiffres.

Un plan utile change **une ou deux choses**, pas tout.`,
      `« J'ai l'impression d'avoir beaucoup travaillé » : est-ce un fait mesuré ? (oui ou non) => non
Combien de choses changer à la fois au maximum ? => 2 || deux`,
      `Remplis les trois colonnes pour chaque matière.
Exporte ton activité depuis Paramètres.
Choisis une seule chose à changer pour le mois 4.`),
    x("ent", "Bilan et preuves d'expérience", "Ranger les preuves de ton travail depuis trois mois.",
      `Pour travailler en Allemagne dans l'informatique sans diplôme, il faut pouvoir **prouver** ton expérience. Ces preuves se construisent dès maintenant.

Pour chaque projet, garde un dossier : devis ou accord écrit, facture, dates de début et de fin, captures, adresse du site, avis du client.

Un projet personnel se présente comme tel : ne le fais jamais passer pour une mission payée.`,
      `Peut-on présenter un projet personnel comme une mission payée ? (oui ou non) => non
Cinq contacts par semaine pendant quatre semaines => 20`,
      `Crée PROJETS/PREUVES avec un dossier par projet.
Compte tes contacts, réponses, rendez-vous et ventes.
Écris l'objectif du mois 4 : un chiffre et une date.`),
  ],
];
