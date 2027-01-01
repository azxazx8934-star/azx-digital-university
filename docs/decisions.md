# Décisions

| Date | Décision | Raison | À vérifier |
|---|---|---|---|
| 2026-12-18 | Next.js 16 + React 19 + TypeScript + Tailwind 4 | Stack du cahier des charges | — |
| 2026-12-18 | V1 sans compte ni serveur de données : tout en local | Principe de sobriété (Plan fondateur) ; utilisable tout de suite et hors ligne | — |
| 2026-12-18 | localStorage plutôt qu'IndexedDB pour la V1 | Données petites (< 1 Mo) ; plus simple et fiable. Passer à IndexedDB si pièces jointes/fichiers | Taille réelle après quelques mois |
| 2026-12-18 | Journal d'événements avec UUID dès la V1 | Permet la synchro Supabase sans perte et l'export pour Claude | — |
| 2026-12-18 | Service worker écrit à la main | Pas de dépendance PWA supplémentaire, stratégie claire | Test réel sur Android |
| 2026-12-18 | Actualités par flux RSS côté serveur | Gratuit, sans clé API | Adresses des flux à vérifier au 1er déploiement (non joignables depuis l'environnement de dev) |
| 2026-12-18 | Professeur IA non implémenté | Fournisseur, clé et budget pas encore choisis | — |
| 2026-12-18 | Semaines 2–12 rédigées par Claude, marquées « À vérifier » | Le PDF ne détaille que le chapitre 1 | Relecture par Azx |
| 2026-12-30 | Rust/WebAssembly pour les simulations seulement, écrans en Next.js | Accord d'Azx ; la vitesse compte dans le laboratoire | — |
| 2026-12-30 | WebAssembly sans dépendance, fichier compilé versionné | 60 Ko, pas de Rust à installer sur Vercel | — |
| 2026-12-30 | Professeur IA par copier-coller vers Claude | Aucune clé ni dépense ; rien n'est envoyé sans Azx | Intégration directe si Azx choisit un budget |
| 2026-12-30 | Cursus : 8 départements (25/20/15/12/10/7/7/4 %) | Plan d'Azx du 30/12/2026, remplace les 6 départements | Durée de chaque module |
| 2026-12-30 | Apparence « Cahier d'écolier », girafe dessinée en SVG | Choix d'Azx ; inspiré de deux images de référence, sans reprendre leurs logos ni leurs personnages | Avis d'Azx sur l'aperçu |
| 2026-12-30 | Animations en CSS/SVG, sans bibliothèque ni vidéo | Léger, marche hors ligne | Fluidité sur un vrai téléphone |
| 2027-01-01 | Un seul chemin : `/programme`, séances de 3 h minutées | Azx trouvait les cours trop vagues | Durées réelles après la semaine 1 |
| 2027-01-01 | Allemand 45 min par jour, pris dans les 3 h ; les 8 départements gardent leurs parts sur le reste | Accord d'Azx, projet Allemagne | Niveau réel après 3 mois |
| 2027-01-01 | Prononciation par la voix de l'appareil, sans fichier audio | Gratuit, hors ligne si la voix est installée | Présence de la voix allemande sur son téléphone |
