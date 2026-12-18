# Architecture (V1)

```
Navigateur (PWA)
 ├─ Écrans Next.js (App Router, pages pré-générées)  ← contenu dans src/content (versionné Git)
 ├─ Stockage local (localStorage, clé azx-du-data-v1)
 │    progression, quiz, notes, carnet, livrables
 │    + journal d'événements (UUID + horodatage)  ← base de la future synchro
 ├─ Service worker public/sw.js
 │    pages : réseau d'abord puis cache · fichiers statiques : cache d'abord · /api : jamais en cache
 └─ /api/news (serveur) → flux RSS publics, cache 1 h
```

## Internet
- **Nouveaux cours** : le contenu est dans le dépôt. Un push → redéploiement → l'appli en ligne reçoit les nouvelles pages (réseau d'abord) et l'accueil affiche les entrées non vues de `changelog.ts`.
- **Actualités** : `app/api/news/route.ts` lit les flux de `src/content/news-sources.ts` côté serveur (pas de problème CORS, pas de clé).

## Accès de Claude à l'activité
- **Maintenant** : Paramètres › « Exporter mon activité » produit `azx-activite-AAAA-MM-JJ.json` (format `azx-activity-v1`) : résumé lisible, séances, quiz et questions ratées, carnet, + sauvegarde complète. Azx l'envoie dans le projet Claude.
- **Avec Supabase** : les événements sont envoyés dans `activity_events` (schéma `supabase/migrations/0001_init.sql`, RLS par utilisateur). Claude lit alors l'activité via le connecteur Supabase, en lecture seule.

## Modèle de données local (`AppData`)
`lessons[lessonId] = { state: consulte|compris|valide, updatedAt }`, `quizzes[quizId] = tentatives[]`, `notes`, `journal[]`, `deliverables`, `selfChecks`, `lastLessonId`, `lastSeenChangelog`, `events[]`.
Identifiants : `s01-j3` (semaine 1 jour 3), `s01-quiz`, `m1-l2` (livrable 2 du mois 1).
