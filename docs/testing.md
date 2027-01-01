# Tests

Commandes : `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

Rust (si `rust/labo` change) : `npm run test:rust`, puis `npm run build:wasm`. Le fichier `public/wasm/azx_labo.wasm` est versionné, car Vercel n'a pas besoin de Rust.

## Résultats : 01/01/2027 (programme précis et allemand)
- Lint, TypeScript, build : OK. Tests unitaires : 26/26 OK, dont durées de chaque bloc, questions, tests de mots et heures du cursus. Rust inchangé, non relancé.
- Chrome headless, 390 et 1280 px : 7 écrans sans débordement ni erreur de console ; questions corrigées, séance terminée puis passage à la suivante, test de mots.
- Non testé : voix allemande sur un vrai appareil, vrais téléphones. Contenu d'allemand à faire relire ; page de la Deutsche Welle non ouverte (bloquée ici).

## Résultats — 30/12/2026 (Cahier d'écolier et animations)
- Lint, TypeScript, build : OK. Tests unitaires : 19/19 OK. Rust inchangé, non relancé.
- Chrome headless, 360, 390 et 1280 px, clair et sombre : 9 écrans sans débordement ni erreur de console ; parcours complet du cours refait, hors ligne compris.
- Animations : 9 scènes de leçon en mouvement, accueil animé sans appui, introduction qui démarre seule ; tout s'arrête si l'appareil réduit les animations, avec un bouton pour les activer.
- Non testé : vrais téléphones Android et PC Windows.

## Résultats — 30/12/2026 (cours pilote)
- Lint, TypeScript, build : OK. Tests unitaires : 17/17 OK. Tests Rust : 13/13 OK.
- Chrome headless, 360 px, 390 px et 1280 px : 9 étapes et 5 autres écrans sans débordement ni erreur de console ; exercices, défis, mini-Internet, évaluation, projet et reprise après rechargement vérifiés.
- Hors ligne (navigateur simulé, cours jamais ouvert avant) : page, laboratoire et navigation OK.
- Non testé : vrais téléphones Android et PC Windows. Vidéos liées non visionnées.

## Résultats — 18/12/2026 (V1)
- Lint : OK, 0 erreur.
- TypeScript : OK.
- Tests unitaires : 8/8 OK (structure des 12 semaines, 72 séances, quiz valides, sources marquées, cursus, analyse RSS/Atom).
- Build : OK, 107 pages générées.
- Vérification manuelle (Chrome headless, PC 1280 px et mobile 420 px) : accueil, séance, quiz, cursus affichés correctement.
- Actualités : l'API répond mais les 4 flux étaient injoignables depuis l'environnement de développement (réseau restreint). À vérifier une fois en ligne.

## Non testé
- Installation PWA réelle sur Android et Windows, mode hors ligne sur appareil.
