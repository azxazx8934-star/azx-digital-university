# AGENTS.md — règles de travail

Ce dépôt est l'appli personnelle d'Azx (débutant, francophone, Niger). Le propriétaire valide les résultats sans lire le code.

## Règles
- Avant chaque lot : lire ce fichier, `docs/progress.md` et les tests existants.
- Après chaque lot : `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. Noter les résultats réels dans `docs/testing.md`.
- Ne jamais supprimer de données utilisateur ni modifier de secrets. Aucun secret dans le navigateur ni dans le dépôt (`.env.example` sans valeurs).
- Ne jamais présenter une fonction simulée comme opérationnelle.
- Demander validation avant : toute dépense, déploiement public, changement d'architecture majeur, transmission de données personnelles.
- Contenu pédagogique : français simple, chaque terme technique expliqué. Ne pas recopier ni traduire intégralement des contenus protégés. Marquer `source: "a-verifier"` tout contenu non relu.
- Ajouter une entrée en haut de `src/content/changelog.ts` pour chaque nouveau cours : c'est ce qui l'affiche comme « Nouveau cours » sur l'accueil.

## Où mettre quoi
- `src/content/` : contenu (cursus, semaines, ressources, sources d'actualités, nouveautés).
- `src/content/cours/` : cours interactifs en 9 étapes ; `src/components/cours/` : leurs activités.
- `rust/labo/` : simulations du laboratoire. Après un changement : `npm run test:rust && npm run build:wasm`.
- `src/lib/` : logique (stockage local, progression, export, RSS).
- `src/components/` : composants visuels.
- `app/` : écrans et routes (`app/api/news` = actualités côté serveur).
- `supabase/migrations/` : schéma de la future synchro.
- `public/sw.js` : service worker (hors ligne). Changer `VERSION` si la stratégie de cache change.
