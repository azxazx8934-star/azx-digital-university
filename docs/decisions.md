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
